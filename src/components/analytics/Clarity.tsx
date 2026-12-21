import Script from "next/script";

export function Clarity() {
  const id = process.env.NEXT_PUBLIC_CLARITY_ID?.trim();
  if (!id) return null;
  return <Script strategy="afterInteractive" src={`https://www.clarity.ms/tag/${encodeURIComponent(id)}`} />;
}
