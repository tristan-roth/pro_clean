import { ImageResponse } from "next/og";

export const alt = "ProClean Auto & Textil — L'exigence du propre, chez vous";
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
          justifyContent: "space-between",
          background: "#F5F3EE",
          color: "#0B1B33",
          padding: 72,
        }}
      >
        <div style={{ display: "flex", fontSize: 40, fontWeight: 700 }}>
          Pro<span style={{ color: "#1D5FD6" }}>Clean</span>
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 84, fontWeight: 700, lineHeight: 1, letterSpacing: -3 }}>
            ProClean Auto & Textil
          </div>
          <div style={{ fontSize: 48, marginTop: 24, color: "#1D5FD6" }}>
            L&apos;exigence du propre, chez vous
          </div>
        </div>
        <div style={{ display: "flex", fontSize: 28, color: "#3A4860" }}>
          À domicile · Vosges & Haute-Marne · dès 39 €
        </div>
      </div>
    ),
    size,
  );
}
