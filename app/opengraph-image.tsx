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
          background: "#f6f2ec",
          fontFamily: "sans-serif",
          padding: "56px 64px",
          position: "relative",
        }}
      >
        {/* Top editorial rule bar */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            borderBottom: "1px solid #e2d9ce",
            paddingBottom: 24,
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
            <div
              style={{
                width: 10,
                height: 10,
                borderRadius: "50%",
                background: "#b3322a",
              }}
            />
            <span style={{ color: "#534c46", fontSize: 20 }}>
              Software Engineer at Wealthyhood
            </span>
          </div>
          <span
            style={{
              color: "#80631d",
              fontSize: 16,
              letterSpacing: "0.14em",
              textTransform: "uppercase",
            }}
          >
            Athens, Greece
          </span>
        </div>

        {/* Main title */}
        <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
          <h1
            style={{
              fontSize: 76,
              fontWeight: 300,
              color: "#161311",
              margin: 0,
              lineHeight: 1.04,
              letterSpacing: "-0.03em",
            }}
          >
            Chris Topalis
          </h1>
          <p
            style={{
              fontSize: 32,
              color: "#b3322a",
              margin: 0,
              fontStyle: "italic",
            }}
          >
            Engineering fintech &amp; commerce built to scale.
          </p>
        </div>

        {/* Bottom stack + domain */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            borderTop: "1px solid #e2d9ce",
            paddingTop: 24,
          }}
        >
          <div style={{ display: "flex", gap: 12 }}>
            {["TypeScript", "React", ".NET 8", "MongoDB"].map((skill) => (
              <span
                key={skill}
                style={{
                  padding: "8px 18px",
                  borderRadius: 999,
                  border: "1px solid #e2d9ce",
                  color: "#534c46",
                  fontSize: 16,
                  background: "#fdfbf8",
                }}
              >
                {skill}
              </span>
            ))}
          </div>
          <span style={{ color: "#6c635b", fontSize: 18 }}>
            christopalis.com
          </span>
        </div>
      </div>
    ),
    { ...size }
  );
}
