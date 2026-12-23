import View from "@/views/privacy";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({ href: "/privacy/" }, "en");

export default function Page() {
  return <View lang="en" />;
}
