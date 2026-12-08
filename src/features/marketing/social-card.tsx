import { ImageResponse } from "next/og";

export const socialSize = { width: 1200, height: 630 };
export const socialContentType = "image/png";

export function renderSocialCard() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: "#151515",
          color: "#F3F0E8",
          padding: "72px",
        }}
      >
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            fontSize: 28,
            letterSpacing: -0.5,
          }}
        >
          <span>a23 labs</span>
          <span style={{ color: "#F26A38" }}>Built for what&apos;s next.</span>
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div
            style={{
              fontSize: 108,
              lineHeight: 0.9,
              letterSpacing: -4,
              fontWeight: 600,
            }}
          >
            Ideas into systems.
          </div>
          <div
            style={{
              width: 180,
              height: 8,
              background: "#F26A38",
              marginTop: 36,
            }}
          />
        </div>
        <div style={{ display: "flex", fontSize: 28, color: "#C4C4BC" }}>
          Digital products, web applications, and automations.
        </div>
      </div>
    ),
    { ...socialSize },
  );
}
