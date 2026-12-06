import { ImageResponse } from "next/og";

export const alt = "Health & Harmony — Doctor-Led Diet Plans & Progno Meal Delivery";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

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
          background: "#0F2E22",
          color: "#FCFCFA",
          padding: "64px 72px",
          fontFamily: "Georgia, serif",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "16px",
            fontSize: 24,
            color: "#B86B11",
            fontWeight: 600,
          }}
        >
          <span>HEALTH &amp; HARMONY · PROGNO</span>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
          <div style={{ fontSize: 58, fontWeight: 700, lineHeight: 1.12 }}>
            Doctor-Led Diet Plans &amp; Custom Meal Delivery
          </div>
          <div style={{ fontSize: 26, color: "#DCE3DE", lineHeight: 1.4 }}>
            Clinical nutrition for Diabetes, PCOS, Thyroid &amp; Weight Loss — with daily doctor audits and Progno chef-cooked meals.
          </div>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            fontSize: 22,
            color: "#EEF2EF",
            borderTop: "1px solid rgba(252,252,250,0.2)",
            paddingTop: "24px",
          }}
        >
          <span>WhatsApp: +91 81417 10180</span>
          <span>@hnh_wellness</span>
        </div>
      </div>
    ),
    { ...size }
  );
}
