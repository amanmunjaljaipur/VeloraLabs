import { ImageResponse } from "next/og";

export const OG_SIZE = { width: 1200, height: 630 };
export const OG_CONTENT_TYPE = "image/png";

export type OgCardProps = {
  eyebrow: string;
  headline: string;
  subtitle: string;
  footer?: string;
};

/**
 * Shared, lightweight OG card renderer for per-page opengraph-image.tsx routes (T9).
 * Uses the default font bundled with next/og, so no font files are added.
 * Brand palette: emerald-black ink, ivory canvas, emerald + gold accents.
 */
export function renderOgCard({
  eyebrow,
  headline,
  subtitle,
  footer = "verlinlabs.com",
}: OgCardProps) {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "64px 72px",
          background: "linear-gradient(135deg, #0b1712 0%, #101914 55%, #064e3b 100%)",
          color: "#faf9f4",
          fontFamily: "sans-serif",
          position: "relative",
        }}
      >
        <div
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            right: 0,
            height: 12,
            display: "flex",
            background: "linear-gradient(90deg, #059669 0%, #6ee7b7 60%, #d4a72c 100%)",
          }}
        />
        <div
          style={{
            position: "absolute",
            right: -140,
            bottom: -180,
            width: 520,
            height: 520,
            borderRadius: 520,
            display: "flex",
            background: "rgba(110, 231, 183, 0.08)",
          }}
        />
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <div style={{ display: "flex", alignItems: "baseline", fontSize: 40, fontWeight: 700 }}>
            <span style={{ color: "#faf9f4" }}>Verlin</span>
            <span style={{ color: "#6ee7b7", marginLeft: 10 }}>Labs</span>
          </div>
          <div
            style={{
              display: "flex",
              padding: "10px 22px",
              borderRadius: 999,
              border: "2px solid rgba(110, 231, 183, 0.55)",
              color: "#6ee7b7",
              fontSize: 26,
              fontWeight: 600,
              letterSpacing: 1,
            }}
          >
            {eyebrow}
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column" }}>
          <div
            style={{
              display: "flex",
              fontSize: headline.length > 34 ? 72 : 84,
              fontWeight: 700,
              lineHeight: 1.08,
              letterSpacing: -1.5,
              color: "#faf9f4",
            }}
          >
            {headline}
          </div>
          <div
            style={{
              display: "flex",
              marginTop: 28,
              fontSize: 34,
              lineHeight: 1.35,
              color: "#d8e3dc",
              maxWidth: 1000,
            }}
          >
            {subtitle}
          </div>
        </div>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            fontSize: 26,
            color: "#a7b8ae",
          }}
        >
          <div style={{ display: "flex" }}>{footer}</div>
          <div style={{ display: "flex", color: "#fdf6e0" }}>Live online · Clarity-first AI learning</div>
        </div>
      </div>
    ),
    OG_SIZE
  );
}
