import type { Metadata } from "next";
import CaseStudyPage from "@/components/case/CaseStudyPage";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "SwiftBill, invoicing for freelancers | Mairo Pedro Isaac",
  description: "Invoices for freelancers and small teams. Make one on the website or on your Android phone, send a clean PDF, and get paid.",
  path: "/projects/swiftbill",
});

export default function SwiftbillPage() {
  return <CaseStudyPage slug="swiftbill" />;
}
