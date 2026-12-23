import { ImageResponse } from "next/og";

export const dynamic = "force-static";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const alt = "Chris Topalis — Software Engineer";

export default function OGImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: "#f5f3ee",
          fontFamily: "Georgia, serif",
          color: "#111110",
        }}
      >
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            padding: "64px 72px 48px",
            gap: 20,
          }}
        >
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              fontFamily: "sans-serif",
              fontSize: 18,
              color: "#585651",
            }}
          >
            <span>Chris Topalis</span>
            <span>Athens, Greece</span>
          </div>
          <h1
            style={{
              fontSize: 64,
              fontWeight: 400,
              lineHeight: 1.08,
              letterSpacing: "-0.025em",
              margin: "12px 0 0",
              maxWidth: 920,
            }}
          >
            Financial APIs and production commerce infrastructure.
          </h1>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            background: "#121211",
            color: "#f5f3ee",
            padding: "36px 72px",
            fontFamily: "monospace",
            fontSize: 18,
          }}
        >
          <span>Wealthyhood · Lacoste · Politeia · AntetokounBros · Bodytalk</span>
          <span style={{ color: "#c96442" }}>christopalis.com</span>
        </div>
      </div>
    ),
    { ...size }
  );
}
