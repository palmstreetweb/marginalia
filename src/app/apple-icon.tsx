import { ImageResponse } from "next/og";
import { business } from "@/lib/business";

export const size = { width: 180, height: 180 };
export const contentType = "image/png";

export default function AppleIcon() {
  const { accent, bg, ink } = business.brand;
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          background: bg,
          display: "flex",
          flexDirection: "column",
          padding: 16,
          position: "relative",
        }}
      >
        <div
          style={{
            position: "absolute",
            top: 18,
            left: 18,
            right: 18,
            fontSize: 12,
            fontFamily: "monospace",
            color: ink,
            letterSpacing: "0.22em",
            textTransform: "uppercase",
            display: "flex",
            justifyContent: "space-between",
          }}
        >
          <span>Vol. XII</span>
          <span style={{ color: accent }}>· No. 4 ·</span>
        </div>
        <div
          style={{
            flex: 1,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <div
            style={{
              fontFamily: "serif",
              fontSize: 140,
              fontStyle: "italic",
              color: accent,
              lineHeight: 1,
              display: "flex",
              marginTop: -6,
            }}
          >
            M
          </div>
        </div>
        <div
          style={{
            position: "absolute",
            bottom: 18,
            left: 18,
            right: 18,
            display: "flex",
            justifyContent: "center",
            borderTop: `1px solid ${ink}`,
            paddingTop: 8,
            fontSize: 11,
            fontFamily: "serif",
            fontStyle: "italic",
            color: ink,
          }}
        >
          Marginalia
        </div>
      </div>
    ),
    { ...size }
  );
}
