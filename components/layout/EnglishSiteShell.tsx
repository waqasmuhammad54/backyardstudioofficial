"use client";

import { usePathname } from "next/navigation";
import DeferredAnalytics from "@/components/analytics/DeferredAnalytics";
import Footer from "@/components/layout/Footer";
import Navbar from "@/components/layout/Navbar";
import CustomCursor from "@/components/shared/CustomCursor";
import WhatsAppButton from "@/components/shared/WhatsAppButton";
import MobileActionBar from "@/components/shared/MobileActionBar";

interface EnglishSiteShellProps {
  children: React.ReactNode;
  measurementId: string;
  schemaSlot?: React.ReactNode;
}

export default function EnglishSiteShell({
  children,
  measurementId,
  schemaSlot,
}: EnglishSiteShellProps) {
  const pathname = usePathname();

  // Admin screens are private application UI. Keep them outside public site
  // chrome, marketing schema and GA without reading request headers on every
  // public page (which would force the whole site through Vercel Functions).
  if (pathname.startsWith("/admin")) return <>{children}</>;

  return (
    <>
      {schemaSlot}
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[100] focus:px-4 focus:py-2 focus:bg-[#d4a017] focus:text-black focus:text-xs focus:font-bold focus:tracking-widest focus:uppercase"
      >
        Skip to main content
      </a>
      <CustomCursor />
      <Navbar />
      <main id="main-content">{children}</main>
      <Footer />
      <WhatsAppButton />
      <MobileActionBar />
      {measurementId ? <DeferredAnalytics measurementId={measurementId} /> : null}
    </>
  );
}
