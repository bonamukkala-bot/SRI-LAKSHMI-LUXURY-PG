import { join } from "node:path";
import sharp from "sharp";

export function badgePng(size: number) {
  return sharp(join(process.cwd(), "public", "sl.svg"), { density: 768 })
    .resize(size, size).png().toBuffer();
}

export async function brandIcon(size: number) {
  return new Response(new Uint8Array(await badgePng(size)), {
    headers: { "Content-Type": "image/png" },
  });
}
