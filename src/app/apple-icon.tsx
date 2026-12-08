import { ImageResponse } from "next/og";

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
          flexDirection: "column",
          background: "#151515",
        }}
      >
        <div
          style={{
            display: "flex",
            flex: 1,
            alignItems: "center",
            justifyContent: "center",
            color: "#F3F0E8",
            fontSize: 92,
            fontWeight: 600,
            letterSpacing: -6,
          }}
        >
          23
        </div>
        <div style={{ display: "flex", height: 12, background: "#F26A38" }} />
      </div>
    ),
    { ...size },
  );
}
