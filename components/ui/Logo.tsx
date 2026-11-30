/**
 * MP logo: a rounded box with "MP" set in the hero headline font
 * (Plus Jakarta Sans, extra bold, tight tracking). Theme colours,
 * so it flips with light and dark mode.
 */
export function LogoMark({ size = 40, inverted = false, className = "" }: { size?: number; inverted?: boolean; className?: string }) {
  const bg = inverted ? "var(--color-black, #000)" : "var(--color-white, #fff)";
  const fg = inverted ? "var(--color-white, #fff)" : "var(--color-black, #000)";
  return (
    <span
      role="img"
      aria-label="MP logo"
      className={`inline-flex shrink-0 items-center justify-center font-display font-extrabold leading-none tracking-[-0.02em] ${className}`}
      style={{ width: size, height: size, borderRadius: size * 0.23, background: bg, color: fg, fontSize: size * 0.56, paddingBottom: size * 0.03, WebkitTextStroke: `${size * 0.028}px currentColor` }}
    >
      MP
    </span>
  );
}

export default function Logo({ showName = true }: { showName?: boolean }) {
  return (
    <span className="inline-flex items-center gap-3">
      <LogoMark />
      {showName && (
        <span className="font-display text-[17px] font-extrabold uppercase tracking-[0.14em] text-white" style={{ WebkitTextStroke: "0.5px currentColor" }}>
          Mairo Pedro
        </span>
      )}
    </span>
  );
}
