import type { Metadata } from "next";
import CaseStudyPage from "@/components/case/CaseStudyPage";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Powerhand Designs, a branding agency website | Mairo Pedro Isaac",
  description: "A business website for a branding agency. Built from scratch in Django, with their domain and business email set up, and handed over on time.",
  path: "/projects/powerhand-design",
});

export default function PowerhandDesignPage() {
  return <CaseStudyPage slug="powerhand-design" />;
}
