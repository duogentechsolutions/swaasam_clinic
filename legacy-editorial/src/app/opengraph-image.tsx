import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { site } from "@/content/site";

export const alt = `${site.doctor.name}, ${site.doctor.title}, ${site.clinic}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

/** Editorial share card, generated at build time. */
export default async function Image() {
  const [regular, italic] = await Promise.all([
    readFile(join(process.cwd(), "assets/fonts/InstrumentSerif-Regular.ttf")),
    readFile(join(process.cwd(), "assets/fonts/InstrumentSerif-Italic.ttf")),
  ]);

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: "#f3efe8",
          color: "#151515",
          padding: "56px 64px",
          fontFamily: "Serif",
        }}
      >
        <div style={{ display: "flex", justifyContent: "space-between", fontSize: 22, letterSpacing: 3, color: "#6a645b", borderBottom: "1px solid rgba(21,21,21,.18)", paddingBottom: 16 }}>
          <span>{site.doctor.name.toUpperCase()}</span>
          <span>REG. NO. {site.doctor.registration}</span>
        </div>
        <div style={{ display: "flex", flexDirection: "column", fontSize: 150, lineHeight: 0.9, letterSpacing: -6 }}>
          <span>Every breath,</span>
          <span style={{ fontStyle: "italic", color: "#1e3d38", paddingLeft: 160 }}>considered.</span>
        </div>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", fontSize: 30 }}>
          <span>{site.clinic}</span>
          <span style={{ fontStyle: "italic", color: "#1e3d38" }}>3000+ bronchoscopies · 750+ thoracoscopies</span>
        </div>
      </div>
    ),
    {
      ...size,
      fonts: [
        { name: "Serif", data: regular, style: "normal", weight: 400 },
        { name: "Serif", data: italic, style: "italic", weight: 400 },
      ],
    }
  );
}
