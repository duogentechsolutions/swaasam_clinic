import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { site } from "@/content/site";

export const alt = `${site.doctor.name}, Pulmonologist: ${site.clinic}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function OG() {
  const dir = join(process.cwd(), "node_modules/@fontsource/manrope/files");
  const [bold, semi] = await Promise.all([
    readFile(join(dir, "manrope-latin-800-normal.woff")),
    readFile(join(dir, "manrope-latin-600-normal.woff")),
  ]);
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", padding: 72, background: "linear-gradient(135deg,#0b2236 0%,#102a43 55%,#0f4a55 100%)", color: "white", fontFamily: "Manrope" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
          <div style={{ width: 56, height: 56, borderRadius: 14, background: "rgba(255,255,255,0.1)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 30, color: "#a6dad5", fontWeight: 800 }}>S</div>
          <div style={{ display: "flex", flexDirection: "column" }}>
            <div style={{ fontSize: 26, fontWeight: 800 }}>{site.clinic}</div>
            <div style={{ fontSize: 18, color: "rgba(255,255,255,0.6)", fontWeight: 600 }}>{site.descriptor}</div>
          </div>
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 22, letterSpacing: 5, color: "#a6dad5", fontWeight: 600 }}>SPECIALIST RESPIRATORY & LUNG CARE</div>
          <div style={{ fontSize: 92, fontWeight: 800, lineHeight: 1.02, marginTop: 18, letterSpacing: -2 }}>Breathe better.</div>
          <div style={{ fontSize: 92, fontWeight: 800, lineHeight: 1.02, color: "#a6dad5", letterSpacing: -2 }}>Live healthier.</div>
        </div>
        <div style={{ display: "flex", gap: 40, fontSize: 24, fontWeight: 600, color: "rgba(255,255,255,0.8)" }}>
          <span>{site.doctor.name}</span><span style={{ color: "rgba(255,255,255,0.4)" }}>·</span>
          <span>{site.doctor.qualifications}</span><span style={{ color: "rgba(255,255,255,0.4)" }}>·</span>
          <span>3000+ bronchoscopies</span>
        </div>
      </div>
    ),
    { ...size, fonts: [{ name: "Manrope", data: bold, weight: 800 }, { name: "Manrope", data: semi, weight: 600 }] },
  );
}
