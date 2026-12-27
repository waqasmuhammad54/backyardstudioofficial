import type { Metadata } from "next";
import { alternatesFor } from "@/lib/hreflang";

export const metadata: Metadata = {
  title: { absolute: "Video Production Portfolio Dubai | Backyard Studio" },
  description:
    "Watch films by Backyard Studio, Dubai: a Total PARCO commercial with Shoaib Akhtar, documentary, sport, travel and event work. Every film plays on the page.",
  alternates: alternatesFor("/portfolio"),
};

export default function PortfolioLayout({ children }: { children: React.ReactNode }) {
  return children;
}
