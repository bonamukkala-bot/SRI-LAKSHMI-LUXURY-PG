import View from "@/views/about";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({ href: "/about/" }, "en");

export default function Page() {
  return <View lang="en" />;
}
