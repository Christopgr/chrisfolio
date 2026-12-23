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
          background: "#faf9f5",
          fontFamily: "Georgia, serif",
          padding: "72px 80px",
          color: "#141413",
        }}
      >
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            borderBottom: "1px solid #e6e4dc",
            paddingBottom: 24,
            fontFamily: "sans-serif",
            fontSize: 18,
            color: "#5e5d59",
          }}
        >
          <span>christopalis.com</span>
          <span>Athens, Greece</span>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
          <h1
            style={{
              fontSize: 68,
              fontWeight: 400,
              margin: 0,
              lineHeight: 1.08,
              letterSpacing: "-0.02em",
            }}
          >
            Chris Topalis
          </h1>
          <p
            style={{
              fontFamily: "sans-serif",
              fontSize: 26,
              color: "#5e5d59",
              margin: 0,
              lineHeight: 1.45,
              maxWidth: 860,
            }}
          >
            Software engineer at Wealthyhood. Previously built e-commerce
            platforms and ERP integrations at SLEED.
          </p>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            borderTop: "1px solid #e6e4dc",
            paddingTop: 24,
            fontFamily: "monospace",
            fontSize: 16,
            color: "#73726c",
          }}
        >
          <span>TypeScript · React · .NET 8 · MongoDB</span>
          <span style={{ color: "#c96442" }}>Software Engineer</span>
        </div>
      </div>
    ),
    { ...size }
  );
}
