/** Loads a Google font for next/og images. Returns null if offline, so the image still renders. */
export async function loadFont(family: string, weight: number, text?: string) {
  try {
    const q = text ? `&text=${encodeURIComponent(text)}` : "";
    const css = await (await fetch(`https://fonts.googleapis.com/css2?family=${family}:wght@${weight}${q}`)).text();
    const url = css.match(/src: url\((.+?)\)/)?.[1];
    return url ? await (await fetch(url)).arrayBuffer() : null;
  } catch {
    return null;
  }
}
