import { pageProperty, trackEvent } from "./analytics";

// Capture before React handlers close menus, open dialogs or change routes.
// Only send controlled attributes, never link URLs, input values or message text.
export function trackClick(event: MouseEvent) {
  if (!(event.target instanceof Element)) return;
  const el = event.target.closest<HTMLElement>("a,button");
  if (!el) return;
  const path = window.location.pathname;
  const pg = el.closest<HTMLElement>("[data-pg]")?.dataset.pg ||
    el.closest<HTMLElement>("[data-theme]")?.dataset.theme || pageProperty(path);
  const location = el.closest<HTMLElement>("[data-location]")?.dataset.location ||
    (pageProperty(path) === "general" ? "page" : "pg_page");
  const params = { pg, location };
  const { room, section, question, photo, action } = el.dataset;
  const href = el.getAttribute("href") ?? "";

  if (href.startsWith("tel:")) trackEvent("call_click", params);
  if (href.startsWith("https://wa.me/") || action === "whatsapp") {
    trackEvent("whatsapp_click", params);
    if (room) trackEvent("room_enquiry_click", { ...params, room_type: room });
    if (location === "chatbot") trackEvent("chatbot_whatsapp_click", params);
  }
  if (href === "#directions" || href.startsWith("https://www.google.com/maps/dir/") || href.startsWith("https://maps.app.goo.gl/")) {
    const { place } = el.dataset;
    trackEvent("directions_click", place ? { ...params, place } : params);
  }
  if (action === "pg_card") trackEvent("pg_card_click", params);
  if (photo) trackEvent("gallery_open", { ...params, photo });
  if (question && el.getAttribute("aria-expanded") === "false") {
    trackEvent("faq_expand", { ...params, question_id: question });
  }
  if (section) trackEvent("section_nav_click", { ...params, section });
}
