export type AnalyticsEvent =
  | "page_view" | "call_click" | "whatsapp_click" | "directions_click"
  | "why_filter_click" | "pg_card_click" | "room_enquiry_click" | "gallery_open" | "faq_expand"
  | "section_nav_click" | "chatbot_open" | "chatbot_question"
  | "chatbot_chip_click" | "chatbot_whatsapp_click";

type Property = "mens" | "womens" | "general";
type Params = Record<string, string | number>;

declare global {
  interface Window {
    gtag?: (command: "event", name: AnalyticsEvent, params: Params) => void;
  }
}

export const gaId = process.env.NEXT_PUBLIC_GA_ID?.trim();

export function pageProperty(path: string): Property {
  if (/^\/mens-pg(?:\/|$)/.test(path)) return "mens";
  if (/^\/womens-pg(?:\/|$)/.test(path)) return "womens";
  return "general";
}

export function trackEvent(name: AnalyticsEvent, params: Params = {}) {
  if (!gaId || typeof window === "undefined" || typeof window.gtag !== "function") return;
  const pg = pageProperty(window.location.pathname);
  try {
    window.gtag("event", name, {
      pg, location: name.startsWith("chatbot_") ? "chatbot" : "page", ...params,
    });
  } catch {
    // A blocked analytics tag must never interrupt navigation or contact actions.
  }
}
