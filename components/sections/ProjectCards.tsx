"use client";

import Image from "next/image";
import Link from "next/link";
import { CSSProperties, FocusEvent, Fragment } from "react";
import LineReveal from "@/components/motion/LineReveal";
import ProjectLinks from "@/components/ProjectLinks";
import { homeCards, projectOrder, projects } from "@/lib/data";

const cards = homeCards.flatMap((card) => {
  const project = projects.find((p) => p.slug === card.slug);
  return project ? [{ ...card, project }] : [];
});

const id = (slug: string) => `work-${slug}`;

// Someone moving with the Tab key can land on a link in a card that is covered. Bring that card back.
function showCard(e: FocusEvent<HTMLElement>, slug: string) {
  if (!e.target.matches(":focus-visible")) return;
  document.getElementById(id(slug))?.scrollIntoView();
}

// Big project cards that slide over each other. All the movement is CSS (see "Home page project cards").
export default function ProjectCards() {
  // Lets each card react to the one coming after it
  const scope = cards.map((_, i) => `--card-${i}`).join(", ");

  return (
    <section className="bg-black border-t border-white/10 pt-20 md:pt-28">
      <div className="container-custom px-6 md:px-12 lg:px-24 pb-10 md:pb-14 flex items-end justify-between gap-6">
        <LineReveal
          as="h2"
          className="text-5xl md:text-7xl font-extrabold tracking-[-0.03em] text-white leading-none"
          lines={["Work"]}
        />
        <Link href="/projects" className="draw-link text-sm font-semibold text-white pb-0.5">
          See all {projectOrder.length} projects →
        </Link>
      </div>

      <div className="cards" style={{ timelineScope: scope } as CSSProperties}>
        {cards.map(({ project: p, wide, phone, size }, i) => {
          const next = cards[i + 1];
          return (
            <Fragment key={p.slug}>
              <div id={id(p.slug)} className="card-mark">
                <span style={{ viewTimeline: `--card-${i} block` } as CSSProperties} />
              </div>
              <article
                className={`card ${i % 2 ? "card-lift" : ""} ${next ? "card-has-next" : ""}`}
                style={
                  {
                    ...(next && { "--next": `--card-${i + 1}` }),
                    "--fit-phone": size[0],
                    "--fit-wide": size[1],
                  } as CSSProperties
                }
                onFocus={(e) => showCard(e, p.slug)}
              >
                <div className="card-face">
                  <div className="card-inside">
                    <h3 className="card-name">{p.title}</h3>
                    <div className="card-picture">
                      <Image {...phone} alt={`${p.title} on a phone`} sizes="74vw" className="is-phone" />
                      <Image {...wide} alt={`${p.title} on a computer`} sizes="(min-width: 1280px) 720px, 60vw" className="is-wide" />
                    </div>
                    <div className="card-text">
                      <p className="text-xs text-grey-2">{p.category}</p>
                      <p className="card-summary">{p.summary}</p>
                      <ProjectLinks project={p} className="mt-3 md:mt-5" />
                      {next && (
                        <a
                          href={`#${id(next.slug)}`}
                          className="mt-4 md:mt-6 inline-flex items-center gap-2 rounded-[6px] border border-white/35 px-4 py-2.5 text-sm font-semibold text-white hover:border-white transition-colors duration-300"
                        >
                          Next: {next.project.title} <span aria-hidden>↓</span>
                        </a>
                      )}
                    </div>
                  </div>
                </div>
              </article>
            </Fragment>
          );
        })}
      </div>
    </section>
  );
}
