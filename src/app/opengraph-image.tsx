import { ImageResponse } from "next/og";

// Social preview card (LinkedIn/X/WhatsApp). Rendered at build time —
// static-export safe. Keep the palette in sync with globals.css.
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const alt = "Aman Garg — Software Engineer";

// required for output: "export" (route is rendered at build time)
export const dynamic = "force-static";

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
          background: "#0a0a0c",
          color: "#e8eaed",
          fontFamily: "sans-serif",
          position: "relative",
          overflow: "hidden",
        }}
      >
        {/* subtle globe rings, top right */}
        <div
          style={{
            position: "absolute",
            top: -160,
            right: -120,
            width: 520,
            height: 520,
            borderRadius: 9999,
            border: "1px solid rgba(100, 255, 218, 0.25)",
          }}
        />
        <div
          style={{
            position: "absolute",
            top: -80,
            right: -40,
            width: 320,
            height: 320,
            borderRadius: 9999,
            border: "1px solid rgba(100, 255, 218, 0.35)",
          }}
        />
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ display: "flex", fontSize: 28, color: "#64ffda", marginBottom: 16 }}>
            ~/Aman
          </div>
          <div style={{ display: "flex", fontSize: 88, fontWeight: 700, letterSpacing: "-0.02em" }}>
            Aman Garg
          </div>
          <div style={{ display: "flex", fontSize: 40, color: "#8b9099", marginTop: 20 }}>
            Software Engineer · Siemens EDA
          </div>
          <div
            style={{
              display: "flex",
              fontSize: 26,
              color: "#8b9099",
              marginTop: 28,
              lineHeight: 1.4,
            }}
          >
            Optimizing silicon power by day, building AI coding agents by night.
          </div>
          <div
            style={{
              display: "flex",
              gap: 28,
              marginTop: 40,
              fontSize: 22,
              color: "#64ffda",
            }}
          >
            <div style={{ display: "flex" }}>github.com/AmnGrg0511</div>
            <div style={{ display: "flex", color: "#8b9099" }}>·</div>
            <div style={{ display: "flex" }}>linkedin.com/in/aman-garg-05</div>
          </div>
        </div>
        {/* accent rule along the bottom */}
        <div
          style={{
            position: "absolute",
            bottom: 0,
            left: 0,
            width: "100%",
            height: 6,
            background: "#64ffda",
          }}
        />
      </div>
    ),
    size
  );
}
