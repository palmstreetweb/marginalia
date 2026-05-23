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
          flexDirection: "column",
          padding: 64,
          position: "relative",
        }}
      >
        {/* Double rule top */}
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            fontFamily: "monospace",
            fontSize: 18,
            letterSpacing: "0.22em",
            textTransform: "uppercase",
            color: inkMuted,
            borderTop: `1px solid ${ink}`,
            borderBottom: `1px solid ${ink}`,
            paddingTop: 14,
            paddingBottom: 14,
            marginBottom: 24,
          }}
        >
          <span>Volume XII · Number 4</span>
          <span style={{ color: accent }}>Spring · MMXXVI</span>
          <span>$18 · Quarterly</span>
        </div>

        {/* Masthead title */}
        <div
          style={{
            fontFamily: "serif",
            fontSize: 220,
            fontWeight: 400,
            letterSpacing: "-0.04em",
            color: ink,
            display: "flex",
            justifyContent: "center",
            lineHeight: 1,
            marginTop: 18,
          }}
        >
          <span style={{ fontStyle: "italic", color: accent }}>M</span>arginalia
        </div>

        {/* Tagline */}
        <div
          style={{
            fontFamily: "serif",
            fontStyle: "italic",
            fontSize: 36,
            color: ink,
            textAlign: "center",
            marginTop: 24,
            display: "flex",
            justifyContent: "center",
          }}
        >
          {business.tagline}
        </div>

        {/* Footer rule */}
        <div
          style={{
            marginTop: "auto",
            paddingTop: 18,
            borderTop: `1px solid ${ink}`,
            display: "flex",
            justifyContent: "space-between",
            fontFamily: "monospace",
            fontSize: 18,
            letterSpacing: "0.22em",
            textTransform: "uppercase",
            color: ink,
          }}
        >
          <span>NYC ↔ World</span>
          <span style={{ color: accent }}>· EST. MMXII ·</span>
          <span>{new URL(business.url).hostname}</span>
        </div>
      </div>
    ),
    { ...size }
  );
}
