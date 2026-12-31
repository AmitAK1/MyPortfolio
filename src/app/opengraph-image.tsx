import { ImageResponse } from "next/og";
import { hero } from "@/data/portfolio";

export const alt = "Amit Kamble | AI Engineer";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          padding: "0 90px",
          background: "#0F1117",
          color: "#F8FAFC"
        }}
      >
        <div style={{ display: "flex", fontSize: 30, letterSpacing: 6, color: "#a78bfa" }}>
          {hero.badge.toUpperCase()}
        </div>
        <div style={{ display: "flex", marginTop: 20, fontSize: 104 }}>{hero.name}</div>
        <div style={{ display: "flex", marginTop: 16, fontSize: 46, color: "#cbd5e1" }}>
          {hero.headlineGradient}
        </div>
        <div
          style={{
            display: "flex",
            marginTop: 48,
            width: 240,
            height: 10,
            borderRadius: 5,
            background: "linear-gradient(90deg, #a78bfa, #7c5cff, #fb923c)"
          }}
        />
      </div>
    ),
    size
  );
}
