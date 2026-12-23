import { ImageResponse } from "next/og";

export const dynamic = "force-static";
export const size = { width: 180, height: 180 };
export const contentType = "image/png";

export default function AppleIcon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "#141413",
          borderRadius: 36,
          fontFamily: "Georgia, serif",
          fontSize: 108,
          fontWeight: 400,
          color: "#faf9f5",
        }}
      >
        C
      </div>
    ),
    { ...size }
  );
}
