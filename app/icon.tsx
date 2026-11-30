import { ImageResponse } from "next/og";

export const size = { width: 64, height: 64 };
export const contentType = "image/png";

async function loadFont(family: string, weight: number, text: string) {
  try {
    const css = await (await fetch(`https://fonts.googleapis.com/css2?family=${family}:wght@${weight}&text=${encodeURIComponent(text)}`)).text();
    const url = css.match(/src: url\((.+?)\)/)?.[1];
    return url ? await (await fetch(url)).arrayBuffer() : null;
  } catch {
    return null;
  }
}

// Browser tab icon: the MP box, letters in the logo font.
export default async function Icon() {
  const bold = await loadFont("Plus+Jakarta+Sans", 800, "MP");
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center", background: "#FFFFFF", borderRadius: 14, color: "#000000", fontFamily: "Jakarta", fontSize: 38, letterSpacing: -1, paddingBottom: 2, WebkitTextStroke: "1.6px #000000" }}>
        MP
      </div>
    ),
    { ...size, fonts: bold ? [{ name: "Jakarta", data: bold, weight: 800, style: "normal" }] : [] }
  );
}
