import type { Metadata } from "next";
import CaseStudyPage from "@/components/case/CaseStudyPage";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Hibare Stays, furnished stays and rentals | Mairo Pedro Isaac",
  description: "A website for furnished stays and rentals. Browse homes, send an enquiry, get an instant moving quote, or list your own place.",
  path: "/projects/hibare-stays",
});

export default function HibareStaysPage() {
  return <CaseStudyPage slug="hibare-stays" />;
}
