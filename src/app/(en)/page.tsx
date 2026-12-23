import View from "@/views/home";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({ href: "/" }, "en");

export default function Page() {
  return <View lang="en" />;
}
