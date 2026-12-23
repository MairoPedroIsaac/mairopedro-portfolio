/* eslint-disable @next/next/no-img-element */

// The final MP logo. The files in public/ are used exactly as designed: white letters on
// dark, black letters on light. globals.css shows the one that fits the current theme.
const RATIO = 136 / 131.98;

export function LogoMark({ height = 44, className = "" }: { height?: number; className?: string }) {
  const size = { width: Math.round(height * RATIO * 100) / 100, height };
  return (
    <span role="img" aria-label="MP logo" className={`inline-flex shrink-0 ${className}`} style={size}>
      <img src="/mp-logo-dark-mode.svg" alt="" className="logo-on-dark h-full w-full" />
      <img src="/mp-logo-light-mode.svg" alt="" className="logo-on-light h-full w-full" />
    </span>
  );
}

export default function Logo({ showName = true }: { showName?: boolean }) {
  return (
    <span className="inline-flex items-center gap-3">
      <LogoMark />
      {showName && (
        <span className="font-display text-[15px] font-extrabold uppercase tracking-[0.2em] text-white">
          Mairo Pedro
        </span>
      )}
    </span>
  );
}
