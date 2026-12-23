// The laptop's story, measured in screens of scrolling.
export const PROJECTS = 4;
export const INTRO = 1.1;
export const EACH = 1.25;
export const OUTRO = 0.8;
export const LENGTH = INTRO + PROJECTS * EACH + OUTRO;

export const clamp = (v: number, lo = 0, hi = 1) => Math.min(hi, Math.max(lo, v));
export const mix = (a: number, b: number, t: number) => a + (b - a) * t;
export function smooth(from: number, to: number, v: number) {
  const t = clamp((v - from) / (to - from));
  return t * t * (3 - 2 * t);
}

/** Where project i starts. */
export const startOf = (i: number) => INTRO + i * EACH;

/** How visible a part is: 0 the opening, 1 to 4 the projects. */
export function visibility(part: number, t: number) {
  if (part === 0) return 1 - smooth(0.55, 0.85, t);
  const start = startOf(part - 1);
  const end = start + EACH;
  return smooth(start - 0.12, start + 0.1, t) * (1 - smooth(end - 0.34, end - 0.14, t));
}

/** Everything the 3D scene needs to know at one point in the story. */
export function pose(t: number) {
  const end = startOf(PROJECTS);
  const open = smooth(0.12, INTRO - 0.05, t) * (1 - smooth(end - 0.05, LENGTH - 0.12, t));
  const aside = smooth(0.45, INTRO, t) * (1 - smooth(end - 0.05, LENGTH - 0.2, t));

  let screen = 0;
  let swing = 0;
  for (let i = 1; i < PROJECTS; i++) {
    const at = startOf(i) - 0.12;
    screen += smooth(at - 0.2, at + 0.2, t);
    const k = clamp((t - (at - 0.42)) / 0.84);
    // Turns one way, then the other, and always comes back to face you.
    swing += Math.sin(k * Math.PI) ** 2 * (i % 2 ? 0.7 : -0.7);
  }
  return { open, aside, screen, swing, late: t > end };
}
