import { ImageResponse } from "next/og";

export const runtime = "edge";
export const alt = "JUSA TOPOGRAFÍA";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OgImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          padding: 80,
          background: "linear-gradient(135deg, #152420 0%, #2a4238 50%, #1a3329 100%)",
          color: "white",
          fontFamily: "system-ui, sans-serif",
        }}
      >
        <div
          style={{
            fontSize: 28,
            fontWeight: 600,
            color: "#e8952f",
            marginBottom: 16,
          }}
        >
          Precisión · Tecnología · Confianza
        </div>
        <div style={{ fontSize: 64, fontWeight: 800, lineHeight: 1.1 }}>
          JUSA TOPOGRAFÍA
        </div>
        <div style={{ fontSize: 28, marginTop: 24, opacity: 0.9, maxWidth: 800 }}>
          Topografía · GNSS · Fotogrametría · LiDAR
        </div>
      </div>
    ),
    { ...size }
  );
}
