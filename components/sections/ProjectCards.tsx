"use client";

import Image from "next/image";
import Link from "next/link";
import { CSSProperties, FocusEvent, Fragment } from "react";
import ProjectLinks from "@/components/ProjectLinks";
import { cardPictures, projectOrder, projects } from "@/lib/data";

const cards = projectOrder.flatMap((slug) => {
  const project = projects.find((p) => p.slug === slug);
  const pictures = cardPictures[slug];
  return project && pictures ? [{ slug, project, ...pictures }] : [];
});

const id = (slug: string) => `work-${slug}`;

// Someone moving with the Tab key can land on a link in a card that is covered. Bring that card back.
function showCard(e: FocusEvent<HTMLElement>, slug: string) {
  if (!e.target.matches(":focus-visible")) return;
  document.getElementById(id(slug))?.scrollIntoView();
}

function CardNumber({ i, category, className }: { i: number; category: string; className: string }) {
  return (
    <div className={`card-number ${className}`}>
      <span className="font-display text-xl md:text-4xl font-extrabold text-grey-1 leading-none tabular-nums">
        {String(i + 1).padStart(2, "0")}
      </span>
      <span className="text-xs text-grey-2">{category}</span>
    </div>
  );
}

// Big project cards that slide over each other. All the movement is CSS (see "Projects page cards" in globals.css).
export default function ProjectCards() {
  // Lets each card react to the one coming after it
  const scope = cards.map((_, i) => `--card-${i}`).join(", ");

  return (
    <div className="cards" style={{ timelineScope: scope } as CSSProperties}>
      {cards.map(({ project: p, wide, phone }, i) => {
        const next = cards[i + 1];
        return (
          <Fragment key={p.slug}>
            <div id={id(p.slug)} className="card-mark">
              <span style={{ viewTimeline: `--card-${i} block` } as CSSProperties} />
            </div>
            <article
              className={`card ${i % 2 ? "card-lift" : ""} ${next ? "card-has-next" : ""}`}
              style={(next && { "--next": `--card-${i + 1}` }) as CSSProperties}
              onFocus={(e) => showCard(e, p.slug)}
            >
              <div className="card-face">
                <div className="card-inside">
                  {/* On phones the number sits at the top, so each project starts with its number. */}
                  <CardNumber i={i} category={p.category} className="is-phone" />
                  <h2 className="card-name">{p.title}</h2>
                  <div className="card-text">
                    <CardNumber i={i} category={p.category} className="is-wide" />
                    <p className="card-summary">{p.summary}</p>
                    <ProjectLinks project={p} caseStudy={false} className="mt-3 md:mt-5" />
                    <div className="mt-4 md:mt-6 flex items-center gap-5">
                      <Link
                        href={p.link}
                        aria-label={`${p.title} case study`}
                        className="group flex-1 md:flex-none inline-flex items-center justify-between gap-6 rounded-[6px] bg-white px-5 md:px-7 py-3 md:py-4 font-semibold text-black hover:bg-grey-1 hover:text-black transition-colors duration-300"
                      >
                        Case study
                        <span aria-hidden className="transition-transform duration-300 group-hover:translate-x-1">→</span>
                      </Link>
                      {next && (
                        <span aria-hidden className="inline-flex items-center gap-1.5 text-sm text-grey-2">
                          Scroll <span className="card-scroll">↓</span>
                        </span>
                      )}
                    </div>
                  </div>
                  {/* Tapping the picture opens the case study too. The button already covers keyboards and screen readers. */}
                  <Link href={p.link} className="card-picture" tabIndex={-1} aria-hidden>
                    <Image {...phone} alt="" sizes="90vw" className="is-phone" />
                    <Image {...wide} alt="" sizes="(min-width: 1280px) 720px, 60vw" className="is-wide" />
                  </Link>
                </div>
              </div>
            </article>
          </Fragment>
        );
      })}
    </div>
  );
}
