"use client";

import Script from "next/script";
import { usePathname, useSearchParams } from "next/navigation";
import { Suspense, useEffect, useRef, useState } from "react";
import { gaId, trackEvent } from "@/lib/analytics";
import { trackClick } from "@/lib/trackClick";

function PageViews() {
  const pathname = usePathname();
  const search = useSearchParams();
  const previous = useRef<string | null>(null);

  useEffect(() => {
    const key = pathname + "?" + search.toString();
    if (previous.current === key) return;
    previous.current = key;
    // Count query-only navigations without forwarding query values.
    trackEvent("page_view", {
      page_path: pathname,
      page_location: window.location.origin + pathname,
      page_title: document.title,
    });
  }, [pathname, search]);

  useEffect(() => {
    document.addEventListener("click", trackClick, true);
    return () => document.removeEventListener("click", trackClick, true);
  }, []);

  return null;
}

export function GoogleAnalytics() {
  const [ready, setReady] = useState(false);
  if (!gaId) return null;
  const safeId = JSON.stringify(gaId).replace(/</g, "\\u003c");
  return (
    <>
      <Script id="ga-init" strategy="afterInteractive" onReady={() => setReady(true)}>
        {`window.dataLayer = window.dataLayer || [];
          window.gtag = window.gtag || function(){window.dataLayer.push(arguments);};
          window.gtag('js', new Date());
          window.gtag('config', ${safeId}, {send_page_view:false});`}
      </Script>
      <Script strategy="afterInteractive" src={`https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(gaId)}`} />
      {ready && <Suspense fallback={null}><PageViews /></Suspense>}
    </>
  );
}
