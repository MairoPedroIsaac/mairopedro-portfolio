import type { Metadata } from "next";
import CaseStudyPage from "@/components/case/CaseStudyPage";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "NephroSasa, a kidney health app | Mairo Pedro Isaac",
  description: "Kidney risk checks and health records for people living with high blood pressure or type 2 diabetes, with secure sharing and online visits with kidney doctors.",
  path: "/projects/nephrosasa-rwanda",
});

export default function NephrosasaRwandaPage() {
  return <CaseStudyPage slug="nephrosasa-rwanda" />;
}
