import type { Locale } from "@/lib/hreflang";
import type { PostExtra } from "./types";
import { AR_POSTS } from "./ar";
import { RU_POSTS } from "./ru";
import { ZH_POSTS } from "./zh";

export const POST_EXTRAS: Record<Locale, Record<string, PostExtra>> = { ar: AR_POSTS, ru: RU_POSTS, zh: ZH_POSTS };
