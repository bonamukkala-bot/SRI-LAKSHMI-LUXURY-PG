import View from "@/views/gallery";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({ href: "/gallery/" }, "en");

export default function Page() {
  return <View lang="en" />;
}
