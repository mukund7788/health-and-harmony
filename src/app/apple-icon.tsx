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
          alignItems: "center",
          justifyContent: "center",
          background: "#0F2E22",
          color: "#FCFCFA",
          borderRadius: "36px",
          fontSize: 72,
          fontWeight: 700,
          fontFamily: "Georgia, serif",
        }}
      >
        HnH
      </div>
    ),
    { ...size }
  );
}
