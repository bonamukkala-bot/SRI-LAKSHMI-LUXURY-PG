import { ImageResponse } from "next/og";
import { brandColors } from "@/data/brand";
import { site } from "@/data/site";

export function brandIcon(size: number) {
  return new ImageResponse(
    <div style={{
      display: "flex", width: "100%", height: "100%", background: brandColors.brand,
      color: brandColors.cream, fontSize: size * 0.54, fontWeight: 700,
      alignItems: "center", justifyContent: "center",
    }}>{site.monogram}</div>,
    { width: size, height: size },
  );
}
