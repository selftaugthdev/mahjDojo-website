import { ImageResponse } from "next/og";

export const alt = "MahjDojo — Learn. Play. Master.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function Image() {
  return new ImageResponse(<div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "center", padding: 80, background: "#fff9ef", color: "#26352d", fontFamily: "serif" }}><div style={{ fontSize: 28, letterSpacing: 8, color: "#315744" }}>MAHJDOJO</div><div style={{ display: "flex", flexDirection: "column", fontSize: 88, lineHeight: 1.05, marginTop: 36 }}><span>From curious</span><span>to confident.</span></div><div style={{ fontSize: 28, marginTop: 48, color: "#315744" }}>Learn. Play. Master.</div></div>, size);
}
