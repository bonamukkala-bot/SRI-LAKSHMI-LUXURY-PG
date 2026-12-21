import { brandIcon } from "@/lib/brandIcon";

export const dynamic = "force-static";
export const size = { width: 180, height: 180 };
export const contentType = "image/png";

export default function Icon() {
  return brandIcon(size.width);
}
