import { ImageResponse } from "next/og";
import { loadFont } from "@/lib/ogFont";

export const size = { width: 64, height: 64 };
export const contentType = "image/png";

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
