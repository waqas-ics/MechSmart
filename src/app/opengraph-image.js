import { ImageResponse } from "next/og";

export const alt = "MechSmart Engineering — Turnkey Industrial Plants";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          padding: "80px",
          backgroundColor: "#303030",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "20px",
            marginBottom: "36px",
          }}
        >
          <div
            style={{
              width: "14px",
              height: "70px",
              backgroundColor: "#E9B600",
            }}
          />
          <div
            style={{
              fontSize: "72px",
              fontWeight: 800,
              color: "#FFFFFF",
              letterSpacing: "-2px",
            }}
          >
            MechSmart
          </div>
        </div>
        <div
          style={{
            fontSize: "34px",
            fontWeight: 600,
            color: "#E9B600",
            letterSpacing: "6px",
            textTransform: "uppercase",
            marginBottom: "28px",
          }}
        >
          Engineering (Pvt.) Limited
        </div>
        <div
          style={{
            fontSize: "40px",
            fontWeight: 700,
            color: "#FFFFFF",
            maxWidth: "900px",
            lineHeight: 1.25,
          }}
        >
          Turnkey Industrial Plants. Engineered, Built, Delivered.
        </div>
        <div
          style={{
            marginTop: "36px",
            fontSize: "26px",
            color: "#D9D9D9",
          }}
        >
          EPC &amp; Turnkey Engineering — Food, Dairy, Chemical &amp; Plasticizer Industries
        </div>
      </div>
    ),
    size,
  );
}
