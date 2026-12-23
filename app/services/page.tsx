import type { Metadata } from "next";
import Services from "@/components/sections/Services";
import HomepageCTA from "@/components/sections/HomepageCTA";
import LineReveal from "@/components/motion/LineReveal";
import Reveal from "@/components/motion/Reveal";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Services | Mairo Pedro Isaac",
  description: "Websites, web apps and mobile apps for small and growing businesses. I handle all of it, from the first design to the day it goes live.",
  path: "/services",
});

export default function ServicesPage() {
  return (
    <main className="min-h-screen">
      <section className="bg-black pt-36 md:pt-44 pb-16 md:pb-24 px-6 md:px-12 lg:px-24">
        <div className="container-page grid md:grid-cols-12 gap-6 items-end">
          <LineReveal
            as="h1"
            className="md:col-span-7 text-6xl md:text-8xl font-extrabold tracking-[-0.04em] text-white leading-none"
            lines={["Services"]}
          />
          <Reveal className="md:col-span-5" delay={200}>
            <p className="text-neutral-400 leading-relaxed">
              Websites, web apps and mobile apps for small and growing businesses. I handle all of it, from the first
              design to the day it goes live. Below, picture one small bakery using all three.
            </p>
          </Reveal>
        </div>
      </section>

      <Services />
      <HomepageCTA />
    </main>
  );
}
