import { ImageResponse } from "next/og";
import { site } from "@/data/site";
import { brandColors } from "@/data/brand";

export const dynamic = "force-static";
export const alt = site.name;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    <div style={{
      display: "flex", width: "100%", height: "100%", padding: 36,
      background: brandColors.cream, color: brandColors.brand,
    }}>
      <div style={{
        display: "flex", flexDirection: "column", width: "100%", alignItems: "center",
        justifyContent: "center", border: "2px solid #14533f55", borderRadius: 32,
      }}>
        <div style={{ fontSize: 108, fontWeight: 700, letterSpacing: -4 }}>{site.name}</div>
        <div style={{ fontSize: 40, marginTop: 18 }}>{site.tagline}</div>
      </div>
    </div>, size,
  );
}
