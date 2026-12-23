import View from "@/views/credits";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({ href: "/credits/" }, "en");

export default function Page() {
  return <View lang="en" />;
}
