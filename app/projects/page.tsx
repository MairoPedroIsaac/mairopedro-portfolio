import type { Metadata } from "next";
import LineReveal from "@/components/motion/LineReveal";
import ProjectCards from "@/components/sections/ProjectCards";
import Reveal from "@/components/motion/Reveal";
import { projectOrder } from "@/lib/data";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Projects | Mairo Pedro Isaac",
  description: "Websites, web apps and mobile apps by Mairo Pedro Isaac, including NephroSasa, SwiftBill, Hibare Stays, Powerhand Designs and Influence Trading House.",
  path: "/projects",
});

export default function ProjectsPage() {
  return (
    <main className="min-h-screen">
      <section className="bg-black pt-36 md:pt-44 pb-10 md:pb-14 px-6 md:px-12 lg:px-24">
        <div className="container-page flex items-end justify-between gap-6">
          <LineReveal
            as="h1"
            className="text-6xl md:text-8xl font-extrabold tracking-[-0.04em] text-white leading-none"
            lines={["Projects"]}
          />
          {/* Counts itself from the project list */}
          {/* Smaller and lighter than the 01, 02 project numbers so it reads as a total */}
          <Reveal className="text-right pb-1.5 md:pb-3" delay={200}>
            <div className="font-display text-2xl md:text-4xl font-medium text-grey-2 leading-none tabular-nums">
              {String(projectOrder.length).padStart(2, "0")}
            </div>
            <div className="mt-1.5 text-[10px] md:text-[11px] uppercase tracking-[0.2em] text-grey-2">In total</div>
          </Reveal>
        </div>
      </section>

      <section className="bg-black">
        <ProjectCards />
      </section>
    </main>
  );
}
