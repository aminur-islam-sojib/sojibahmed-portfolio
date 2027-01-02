import { ImageResponse } from "next/og";

export const alt = "Sojib Ahmed — Full-Stack Web & App Developer";
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";

const LIVE_PROJECTS = [
  "DayBook",
  "DriveSync",
  "Mashjid Hisab",
  "STYLQO",
  "Voice Typer",
];

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          backgroundColor: "#F6F5F1",
          color: "#0E0E0E",
          padding: "64px 72px",
          fontFamily: "sans-serif",
          position: "relative",
        }}
      >
        {/* Subtle top accent bar */}
        <div
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            right: 0,
            height: 6,
            backgroundColor: "#2F55FF",
          }}
        />

        {/* Top row: mono tag + monogram */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            width: "100%",
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 12,
              fontSize: 20,
              fontFamily: "monospace",
              letterSpacing: "0.02em",
              color: "#4A4A46",
            }}
          >
            <div
              style={{
                width: 10,
                height: 10,
                borderRadius: 999,
                backgroundColor: "#2F55FF",
              }}
            />
            sojibahmed.xyz · Dhaka, Bangladesh
          </div>

          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              width: 48,
              height: 48,
              borderRadius: 12,
              backgroundColor: "#0E0E0E",
              color: "#F6F5F1",
              fontSize: 28,
              fontWeight: 800,
            }}
          >
            S
          </div>
        </div>

        {/* Center display block */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: 20,
            maxWidth: 980,
          }}
        >
          <div
            style={{
              fontSize: 104,
              fontWeight: 800,
              letterSpacing: "-0.045em",
              lineHeight: 0.98,
              color: "#0E0E0E",
            }}
          >
            Sojib Ahmed
          </div>
          <div
            style={{
              fontSize: 30,
              fontWeight: 400,
              letterSpacing: "-0.015em",
              lineHeight: 1.35,
              color: "#3F3F3B",
            }}
          >
            Full-Stack Web &amp; App Developer — Next.js, TypeScript, SaaS &amp;
            Native Apps
          </div>
        </div>

        {/* Bottom row: 5 live projects */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            borderTop: "1px solid #DFDDD6",
            paddingTop: 28,
            width: "100%",
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 14,
              flexWrap: "wrap",
            }}
          >
            {LIVE_PROJECTS.map((name) => (
              <div
                key={name}
                style={{
                  display: "flex",
                  alignItems: "center",
                  padding: "8px 16px",
                  borderRadius: 999,
                  backgroundColor: "#EAE8E1",
                  color: "#0E0E0E",
                  fontSize: 18,
                  fontWeight: 500,
                }}
              >
                {name}
              </div>
            ))}
          </div>
          <div
            style={{
              fontSize: 16,
              fontFamily: "monospace",
              color: "#2F55FF",
              letterSpacing: "0.04em",
            }}
          >
            PORTFOLIO
          </div>
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}
