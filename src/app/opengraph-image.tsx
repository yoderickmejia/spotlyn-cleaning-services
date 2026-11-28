import { ImageResponse } from "next/og";
import { site } from "@/config/site";

export const alt = `${site.name} — ${site.tagline}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

// Branded social share card. Uses the system font (no remote fetch) so it stays
// reliable in offline/CI builds.
export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "72px",
          backgroundColor: "#0f4c5c",
          backgroundImage:
            "radial-gradient(60% 70% at 78% 18%, rgba(34,184,167,0.45), transparent 60%)",
          color: "#f3fbfa",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
          <div
            style={{
              width: 64,
              height: 64,
              borderRadius: 18,
              background: "#22b8a7",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              color: "#06262e",
              fontSize: 40,
              fontWeight: 800,
            }}
          >
            S
          </div>
          <div style={{ fontSize: 34, fontWeight: 700, letterSpacing: -1 }}>Spotlyn</div>
        </div>

        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 76, fontWeight: 800, lineHeight: 1.05, letterSpacing: -2 }}>
            Spotless house cleaning
          </div>
          <div
            style={{
              display: "flex",
              fontSize: 76,
              fontWeight: 800,
              lineHeight: 1.05,
              letterSpacing: -2,
            }}
          >
            in&nbsp;<span style={{ color: "#5fe0d0" }}>{site.serviceRegion}</span>
          </div>
          <div style={{ marginTop: 24, fontSize: 32, color: "#b9e6e0", fontWeight: 500 }}>
            {`${site.tagline} · Licensed & insured · Free quotes`}
          </div>
        </div>
      </div>
    ),
    { ...size },
  );
}
