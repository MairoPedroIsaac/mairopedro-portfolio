"use client";

import { projects, projectOrder as order } from "@/lib/data";
import ProjectReel from "@/components/ProjectReel";
import Reveal from "@/components/motion/Reveal";


// Pass `slugs` to show only those projects (the home page does), otherwise all of them in order.
export default function WorkList({ slugs }: { slugs?: string[] }) {
  const list = (slugs ?? order)
    .map((slug) => projects.find((p) => p.slug === slug))
    .filter((p): p is (typeof projects)[number] => Boolean(p));

  return (
    <div className="space-y-24 md:space-y-36">
      {list.map((p, i) => (
        <article key={p.slug} className="grid md:grid-cols-12 gap-6 md:gap-12 items-end">
          <div className={`md:col-span-8 ${i % 2 ? "md:order-2" : ""}`}>
            {/* On phones the number sits above the image, so each project starts with its number. */}
            <div className="md:hidden flex items-baseline justify-between mb-5">
              <span className="font-display text-5xl font-extrabold text-grey-1 leading-none tabular-nums">
                {String(i + 1).padStart(2, "0")}
              </span>
              <span className="text-xs text-grey-2">{p.category}</span>
            </div>
            <ProjectReel video={p.video} poster={p.poster} title={p.title} href={p.link} phoneVideo={p.phoneVideo} phonePoster={p.phonePoster} />
          </div>

          <Reveal className={`md:col-span-4 ${i % 2 ? "md:order-1" : ""}`}>
            <div className="hidden md:flex items-baseline justify-between border-b border-white/15 pb-4 mb-5">
              <span className="font-display text-5xl md:text-6xl font-extrabold text-grey-1 leading-none tabular-nums">
                {String(i + 1).padStart(2, "0")}
              </span>
              <span className="text-xs text-grey-2">{p.category}</span>
            </div>
            <h3 className="text-3xl md:text-4xl font-bold text-white leading-tight">{p.title}</h3>
            <p className="mt-4 text-neutral-400 leading-relaxed">{p.summary}</p>
            <p className="mt-5 text-sm text-neutral-500">{p.techStack.slice(0, 4).join("  /  ")}</p>
            <div className="mt-7 flex flex-wrap gap-x-6 gap-y-3 text-sm font-semibold">
              <a href={p.link} className="draw-link text-white pb-0.5">
                Case study
              </a>
              {p.externalLink && !p.liveOffline && (
                <a
                  href={p.externalLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="draw-link text-grey-1 hover:text-white pb-0.5"
                >
                  Live site ↗
                </a>
              )}
              {p.appLink && (
                <a
                  href={p.appLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="draw-link text-grey-1 hover:text-white pb-0.5"
                >
                  Android app ↗
                </a>
              )}
            </div>
          </Reveal>
        </article>
      ))}
    </div>
  );
}
