import { ImageResponse } from "next/og";
import { loadFont } from "@/lib/ogFont";

export const size = { width: 180, height: 180 };
export const contentType = "image/png";

export default async function AppleIcon() {
  const bold = await loadFont("Plus+Jakarta+Sans", 800, "MP");
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center", background: "#000000", borderRadius: 0, color: "#FFFFFF", fontFamily: "Jakarta", fontSize: 104, letterSpacing: -2.5, paddingBottom: 5, WebkitTextStroke: "4px #FFFFFF" }}>
        MP
      </div>
    ),
    { ...size, fonts: bold ? [{ name: "Jakarta", data: bold, weight: 800, style: "normal" }] : [] }
  );
}
