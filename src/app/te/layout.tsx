import SiteLayout from "@/views/SiteLayout";
export { metadata, viewport } from "@/views/SiteLayout";

export default function Layout({ children }: { children: React.ReactNode }) {
  return <SiteLayout lang="te">{children}</SiteLayout>;
}
