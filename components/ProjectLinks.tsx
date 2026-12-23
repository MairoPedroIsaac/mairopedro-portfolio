import type { projects } from "@/lib/data";

// The Case study / Live site / Android app links for one project.
export default function ProjectLinks({ project: p, className = "" }: { project: (typeof projects)[number]; className?: string }) {
  return (
    <div className={`flex flex-wrap gap-x-6 gap-y-3 text-sm font-semibold ${className}`}>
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
  );
}
