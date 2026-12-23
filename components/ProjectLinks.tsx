import type { projects } from "@/lib/data";

type Props = {
  project: (typeof projects)[number];
  className?: string;
  // Leave out where the case study has its own button
  caseStudy?: boolean;
};

// The Case study / Live site / Android app links for one project.
export default function ProjectLinks({ project: p, className = "", caseStudy = true }: Props) {
  const live = p.externalLink && !p.liveOffline;
  if (!caseStudy && !live && !p.appLink && !p.codeLink) return null;

  return (
    <div className={`flex flex-wrap gap-x-6 gap-y-3 text-sm font-semibold ${className}`}>
      {caseStudy && (
        <a href={p.link} className="draw-link text-white pb-0.5">
          Case study
        </a>
      )}
      {live && (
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
      {p.codeLink && (
        <a
          href={p.codeLink}
          target="_blank"
          rel="noopener noreferrer"
          className="draw-link text-grey-1 hover:text-white pb-0.5"
        >
          Code on GitHub ↗
        </a>
      )}
    </div>
  );
}
