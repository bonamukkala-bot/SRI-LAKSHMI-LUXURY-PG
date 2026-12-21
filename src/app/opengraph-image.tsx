import { ImageResponse } from "next/og";
import { site } from "@/data/site";
import { brandColors } from "@/data/brand";
import { badgePng } from "@/lib/brandIcon";

export const dynamic = "force-static";
export const alt = site.homeLabel;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function OpenGraphImage() {
  const badge = await badgePng(540);
  return new ImageResponse(
    <div style={{
      display: "flex", width: "100%", height: "100%", padding: 32,
      background: brandColors.navy, color: brandColors.lightGold,
    }}>
      <div style={{
        display: "flex", flexDirection: "column", width: "100%", alignItems: "center",
        justifyContent: "center", border: "2px solid " + brandColors.gold, borderRadius: 36,
      }}>
        {/* ImageResponse renders the badge directly into the social PNG. */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={"data:image/png;base64," + badge.toString("base64")} alt="" width={270} height={270} />
        <div style={{ fontSize: 68, marginTop: 26, letterSpacing: 8 }}>{site.shortName.toUpperCase()}</div>
        <div style={{ fontSize: 24, marginTop: 12, color: brandColors.gold, letterSpacing: 5 }}>{site.logoSubtitle.toUpperCase()}</div>
      </div>
    </div>, size,
  );
}
