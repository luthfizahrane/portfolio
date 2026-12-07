import { ImageResponse } from "next/og";
import { profile } from "@/data/profile";

export const size = {
  width: 1200,
  height: 630,
};

export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          height: "100%",
          width: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          backgroundColor: "#09090b",
          color: "#fafafa",
          padding: "72px",
          fontFamily: "sans-serif",
          border: "1px solid #27272a",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "16px",
          }}
        >
          <div
            style={{
              width: "44px",
              height: "44px",
              borderRadius: "10px",
              backgroundColor: "#111113",
              border: "1px solid #27272a",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              color: "#6366f1",
              fontSize: "20px",
              fontWeight: 700,
            }}
          >
            {profile.shortName}
          </div>
          <span style={{ fontSize: "24px", color: "#a1a1aa" }}>
            {profile.name}
          </span>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
          <div
            style={{
              fontSize: "22px",
              color: "#6366f1",
              textTransform: "uppercase",
              letterSpacing: "0.08em",
            }}
          >
            {profile.role}
          </div>
          <div
            style={{
              fontSize: "52px",
              fontWeight: 700,
              lineHeight: 1.15,
              maxWidth: "980px",
            }}
          >
            {profile.headline}
          </div>
        </div>

        <div
          style={{
            display: "flex",
            gap: "24px",
            fontSize: "20px",
            color: "#a1a1aa",
          }}
        >
          <span>Machine Learning &amp; NLP</span>
          <span>·</span>
          <span>Software Engineering</span>
          <span>·</span>
          <span>Teaching Assistant</span>
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}
