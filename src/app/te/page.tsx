import View from "@/views/home";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({ href: "/" }, "te");

export default function Page() {
  return <View lang="te" />;
}
