"use client";

import DownloadCVButton from "@/components/ui/DownloadCVButton";
import { projectOrder } from "@/lib/data";
import TechBadge from "@/components/ui/TechBadge";
import LineReveal from "@/components/motion/LineReveal";
import Reveal from "@/components/motion/Reveal";
import CountUp from "@/components/motion/CountUp";

const facts = [
  { value: 4, suffix: "+", label: "Years of experience" },
  // Counted from the project list, so it stays right when a project is added.
  { value: projectOrder.length, suffix: "", label: "Projects built" },
  { value: 100, suffix: "%", label: "Delivered on time" },
];

// Grouped by what each one is for, so the list can be read at a glance.
const toolGroups = [
  { name: "Front end", tools: ["Next.js", "React", "TypeScript", "JavaScript", "Tailwind CSS", "Responsive Design"] },
  { name: "Back end", tools: ["Django", "Python", "Node.js", "Express.js", "RESTful APIs"] },
  { name: "Data and AI", tools: ["PostgreSQL", "MongoDB", "Scikit-Learn"] },
  { name: "Mobile and tools", tools: ["React Native", "Git", "Docker", "AWS"] },
];

export default function About() {
  return (
    <section id="about" className="section-padding bg-white">
      <div className="container-page space-y-20">
        <div className="grid md:grid-cols-12 gap-14 items-start">

          {/* Story */}
          <div className="md:col-span-7 space-y-6">
            <LineReveal
              as="h2"
              className="text-4xl md:text-6xl font-extrabold tracking-[-0.03em] text-black leading-[1.02]"
              lines={["One step", <span key="g" className="text-grey-3">at a time.</span>]}
            />
            <Reveal className="space-y-5 text-neutral-700 text-lg leading-relaxed max-w-2xl">
              <p>
                I&apos;m Mairo, a full-stack developer. I build websites, web apps and mobile apps with Next.js,
                Django, Python and Node.js.
              </p>
              <p>
                Before I wrote code for a living, I spent years studying and testing trading strategies. That&apos;s
                where my patience for detail comes from, and why I enjoy building things around money and numbers,
                like SwiftBill and Influence Trading House.
              </p>
              <p>
                Powerhand Designs was built for a client. Hibare Stays is a property platform I designed and built
                from start to finish. SwiftBill, NephroSasa and Influence Trading House I built to push myself further. Every project is a step up, and I give each one my full attention.
              </p>
              <p>
                If you message me, I&apos;ll be there. I reply quickly, I keep to the dates we agree on, and I
                don&apos;t hand over work I&apos;m not proud of.
              </p>
            </Reveal>
            <DownloadCVButton className="inline-flex items-center gap-2 px-6 py-3 bg-black text-white font-semibold rounded-[6px] hover:bg-grey-3 transition-colors duration-300 no-underline" iconClassName="w-4 h-4" />
          </div>

          {/* Tools */}
          <div className="md:col-span-5">
            <h3 className="text-2xl md:text-3xl font-bold text-black">What I work with</h3>
            <div className="mt-6">
              {toolGroups.map((group, i) => (
                <Reveal key={group.name} delay={i * 120} className="border-t border-neutral-200 py-5">
                  <h4 className="text-sm font-medium text-neutral-500 tracking-normal">{group.name}</h4>
                  <ul className="mt-4 grid grid-cols-2 lg:grid-cols-3 gap-x-4 gap-y-4">
                    {group.tools.map((tool) => (
                      <li key={tool}>
                        <TechBadge
                          tech={tool}
                          mode="always"
                          className="!p-0 !bg-transparent !border-none !gap-2.5 !text-[0.95rem] lg:!text-sm !text-black !leading-tight [&_svg]:!w-5 [&_svg]:!h-5 [&_svg]:flex-shrink-0"
                        />
                      </li>
                    ))}
                  </ul>
                </Reveal>
              ))}
            </div>
          </div>
        </div>

        {/* Plain facts */}
        <div className="grid grid-cols-3 gap-x-4 border-t border-neutral-200">
          {facts.map((f, i) => (
            <Reveal key={f.label} delay={i * 120} className="pt-8">
              <CountUp to={f.value} suffix={f.suffix} className="block font-display text-[min(2.25rem,9vw)] sm:text-5xl md:text-6xl font-extrabold tracking-tight text-black" />
              <div className="text-neutral-500 text-[0.8rem] sm:text-sm leading-snug mt-2">{f.label}</div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
