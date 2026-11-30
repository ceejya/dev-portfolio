import { ImageResponse } from "next/og";

export const alt = "John Ojasanya — Software Engineer";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", padding: "64px 72px", color: "#edf3fb", background: "#080b11", fontFamily: "sans-serif" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 14, fontSize: 22, color: "#9eacc0" }}>
          <div style={{ width: 40, height: 40, borderRadius: 12, display: "flex", alignItems: "center", justifyContent: "center", background: "#121b29", color: "#85b4ff", fontSize: 20, fontWeight: 700 }}>jo.</div>
          <span>JOHN OJASANYA</span>
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
          <div style={{ display: "flex", fontSize: 24, letterSpacing: 5, color: "#85b4ff" }}>SOFTWARE ENGINEER</div>
          <div style={{ display: "flex", flexDirection: "column", fontSize: 76, lineHeight: 1.08, fontWeight: 600, letterSpacing: -3 }}>
            <span>Building thoughtful</span>
            <span>digital experiences.</span>
          </div>
        </div>
        <div style={{ display: "flex", justifyContent: "space-between", borderTop: "1px solid #293342", paddingTop: 20, color: "#8c9caf", fontSize: 18 }}>
          <span>Curiosity, craft &amp; useful software</span><span>johnojasanya57@gmail.com</span>
        </div>
      </div>
    ),
    { ...size },
  );
}
