import View from "@/views/faq";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({ href: "/faq/" }, "te");

export default function Page() {
  return <View lang="te" />;
}
