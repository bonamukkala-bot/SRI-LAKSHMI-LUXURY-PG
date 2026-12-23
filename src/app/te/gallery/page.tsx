import View from "@/views/gallery";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({ href: "/gallery/" }, "te");

export default function Page() {
  return <View lang="te" />;
}
