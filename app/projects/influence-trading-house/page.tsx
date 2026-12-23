import type { Metadata } from "next";
import CaseStudyPage from "@/components/case/CaseStudyPage";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Influence Trading House, a trade journal | Mairo Pedro Isaac",
  description: "An automatic trade journal for MetaTrader 5. Connect MT5 once, every trade saves itself, and ITH shows which strategy really makes money.",
  path: "/projects/influence-trading-house",
});

export default function InfluenceTradingHousePage() {
  return <CaseStudyPage slug="influence-trading-house" />;
}
