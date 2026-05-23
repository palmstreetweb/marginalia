import { ImageResponse } from "next/og";
import { business } from "@/lib/business";

export const size = { width: 32, height: 32 };
export const contentType = "image/png";

export default function Icon() {
  const { accent, bg } = business.brand;
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          background: bg,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          fontFamily: "serif",
          border: `2px solid ${accent}`,
          borderRadius: 0,
        }}
      >
        <div
          style={{
            fontSize: 24,
            fontStyle: "italic",
            color: accent,
            fontWeight: 700,
            lineHeight: 1,
            display: "flex",
            marginTop: -2,
          }}
        >
          M
        </div>
      </div>
    ),
    { ...size }
  );
}
