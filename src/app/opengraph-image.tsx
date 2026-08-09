import { ImageResponse } from "next/og";

import { site } from "@/data/site";

export const alt = `${site.name} — ${site.description}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

/**
 * Social card, generated at build time from the same tokens as the site.
 * System fonts only — no network fetch, so the build never depends on a
 * font CDN being reachable.
 */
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
          backgroundColor: "#171721",
          padding: "72px",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "16px",
            fontSize: 24,
            color: "#c3c3cc",
            letterSpacing: "0.08em",
            textTransform: "uppercase",
          }}
        >
          <div
            style={{
              width: "56px",
              height: "2px",
              backgroundColor: "#70707d",
            }}
          />
          Portfolio
        </div>

        <div style={{ display: "flex", flexDirection: "column" }}>
          <div
            style={{
              fontSize: 84,
              color: "#ededf3",
              lineHeight: 1.1,
              letterSpacing: "0.01em",
            }}
          >
            {site.name}
          </div>
          <div
            style={{
              marginTop: "24px",
              fontSize: 34,
              color: "#c3c3cc",
              lineHeight: 1.35,
            }}
          >
            {site.professionalTitle}
          </div>
        </div>

        <div style={{ display: "flex", alignItems: "center", gap: "20px" }}>
          <div
            style={{
              width: "20px",
              height: "20px",
              borderRadius: "20px",
              backgroundColor: "#5266eb",
            }}
          />
          <div style={{ fontSize: 26, color: "#ededf3" }}>{site.email}</div>
        </div>
      </div>
    ),
    size,
  );
}
