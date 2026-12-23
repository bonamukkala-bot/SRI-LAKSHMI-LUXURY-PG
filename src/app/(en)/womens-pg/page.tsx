import View from "@/views/womens-pg";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({ href: "/womens-pg/" }, "en");

export default function Page() {
  return <View lang="en" />;
}
