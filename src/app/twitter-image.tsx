import { ImageResponse } from "next/og";
import { business } from "@/lib/business";

export const alt = `${business.name} — ${business.tagline}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function Image() {
  const { accent, bg, ink, inkMuted } = business.brand;

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          background: bg,
          color: ink,
          fontFamily: "serif",
          display: "flex",
          padding: 56,
          gap: 48,
        }}
      >
        {/* Left column: cover */}
        <div
          style={{
            width: 360,
            border: `2px solid ${ink}`,
            padding: 24,
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
          }}
        >
          <div
            style={{
              fontFamily: "monospace",
              fontSize: 14,
              letterSpacing: "0.22em",
              textTransform: "uppercase",
              color: inkMuted,
              display: "flex",
              justifyContent: "space-between",
            }}
          >
            <span>Vol. XII</span>
            <span>No. 4</span>
          </div>
          <div
            style={{
              fontFamily: "serif",
              fontSize: 100,
              letterSpacing: "-0.03em",
              color: ink,
              lineHeight: 0.95,
              display: "flex",
            }}
          >
            <span style={{ fontStyle: "italic", color: accent }}>M</span>arginalia
          </div>
          <div
            style={{
              fontFamily: "serif",
              fontStyle: "italic",
              fontSize: 22,
              color: ink,
              borderTop: `1px solid ${ink}`,
              paddingTop: 12,
              display: "flex",
            }}
          >
            On the long look around.
          </div>
        </div>

        {/* Right column: editorial */}
        <div style={{ flex: 1, display: "flex", flexDirection: "column", justifyContent: "space-between" }}>
          <div
            style={{
              fontFamily: "monospace",
              fontSize: 18,
              letterSpacing: "0.22em",
              textTransform: "uppercase",
              color: accent,
              display: "flex",
            }}
          >
            From the Editors —
          </div>
          <div
            style={{
              fontFamily: "serif",
              fontSize: 46,
              fontStyle: "italic",
              lineHeight: 1.15,
              color: ink,
              display: "flex",
            }}
          >
            “A quarterly journal of essays, drawings, and small things written in the margins.”
          </div>
          <div
            style={{
              fontFamily: "monospace",
              fontSize: 18,
              letterSpacing: "0.22em",
              textTransform: "uppercase",
              color: ink,
              borderTop: `1px solid ${ink}`,
              paddingTop: 16,
              display: "flex",
              justifyContent: "space-between",
            }}
          >
            <span>Spring MMXXVI</span>
            <span style={{ color: accent }}>{new URL(business.url).hostname}</span>
          </div>
        </div>
      </div>
    ),
    { ...size }
  );
}
