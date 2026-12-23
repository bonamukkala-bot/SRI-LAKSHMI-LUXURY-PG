import View from "@/views/contact";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({ href: "/contact/" }, "te");

export default function Page() {
  return <View lang="te" />;
}
