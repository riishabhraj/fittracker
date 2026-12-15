import { ImageResponse } from "next/og"

export const alt = "FitTracker — Train smarter. Track progress. Get stronger."
export const size = { width: 1200, height: 630 }
export const contentType = "image/png"

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          padding: "80px",
          background: "radial-gradient(circle at 80% 0%, #2c3d00 0%, #0f0f0f 55%)",
          color: "white",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", fontSize: 40, fontWeight: 700 }}>
          <div style={{ width: 20, height: 20, borderRadius: 10, background: "#AAFF00", marginRight: 16 }} />
          FitTracker
        </div>
        <div style={{ display: "flex", flexDirection: "column", marginTop: 48, fontSize: 84, fontWeight: 800, lineHeight: 1.05 }}>
          <span>Train smarter.</span>
          <span>Track progress.</span>
          <span style={{ color: "#AAFF00" }}>Get stronger.</span>
        </div>
        <div style={{ marginTop: 40, fontSize: 30, color: "#a3a3a3" }}>Workout tracking for iPhone, Android and desktop</div>
      </div>
    ),
    size,
  )
}
