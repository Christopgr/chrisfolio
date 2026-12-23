import { ImageResponse } from "next/og";

export const dynamic = "force-static";
export const size = { width: 32, height: 32 };
export const contentType = "image/png";

export default function Icon() {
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
          borderRadius: 6,
          fontFamily: "Georgia, serif",
          fontSize: 19,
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
