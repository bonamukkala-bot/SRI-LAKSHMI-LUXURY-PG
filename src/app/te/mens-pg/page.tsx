import View from "@/views/mens-pg";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({ href: "/mens-pg/" }, "te");

export default function Page() {
  return <View lang="te" />;
}
