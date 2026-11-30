import { createCipheriv, createHash, randomBytes, timingSafeEqual } from "node:crypto";
import { NextRequest, NextResponse } from "next/server";

export const dynamic = "force-dynamic";
export const runtime = "nodejs";

const REQUIRED_ENV_KEYS = [
  "SUPABASE_SERVICE_ROLE_KEY",
  "SUPABASE_URL",
  "ADMIN_PASSWORD",
  "GITHUB_TOKEN",
  "RESEND_API_KEY",
] as const;

function authorized(request: NextRequest, expected: string): boolean {
  const provided = request.headers.get("authorization")?.replace(/^Bearer\s+/i, "") ?? "";
  const providedBuffer = Buffer.from(provided);
  const expectedBuffer = Buffer.from(expected);

  return (
    providedBuffer.length === expectedBuffer.length &&
    timingSafeEqual(providedBuffer, expectedBuffer)
  );
}

export async function POST(request: NextRequest) {
  const migrationToken = process.env.MIGRATION_EXPORT_TOKEN;

  if (!migrationToken || !authorized(request, migrationToken)) {
    return new NextResponse(null, {
      status: 404,
      headers: { "Cache-Control": "no-store" },
    });
  }

  const missing = REQUIRED_ENV_KEYS.filter((key) => !process.env[key]);
  if (missing.length > 0) {
    return NextResponse.json(
      { error: "Required environment variables are missing", missing },
      { status: 503, headers: { "Cache-Control": "no-store" } },
    );
  }

  const payload = Object.fromEntries(
    REQUIRED_ENV_KEYS.map((key) => [key, process.env[key]]),
  );
  const key = createHash("sha256").update(migrationToken).digest();
  const iv = randomBytes(12);
  const cipher = createCipheriv("aes-256-gcm", key, iv);
  const ciphertext = Buffer.concat([
    cipher.update(JSON.stringify(payload), "utf8"),
    cipher.final(),
  ]);

  return NextResponse.json(
    {
      algorithm: "aes-256-gcm",
      iv: iv.toString("base64"),
      tag: cipher.getAuthTag().toString("base64"),
      ciphertext: ciphertext.toString("base64"),
    },
    { headers: { "Cache-Control": "no-store" } },
  );
}
