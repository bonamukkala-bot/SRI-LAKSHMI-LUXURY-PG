import { useEffect, useRef } from "react";

export function useEntrance<T extends HTMLElement>(enabled = true) {
  const ref = useRef<T>(null);
  useEffect(() => {
    const root = ref.current;
    if (!root || !enabled) return;
    const observer = new IntersectionObserver((entries) => {
      let delay = 0;
      for (const entry of entries) {
        const el = entry.target as HTMLElement;
        el.toggleAttribute(
          "data-running",
          entry.isIntersecting && !document.hidden,
        );
        if (entry.isIntersecting && !el.hasAttribute("data-seen")) {
          el.style.setProperty("--delay", delay++ * 65 + "ms");
          el.setAttribute("data-seen", "");
        }
      }
    });
    const nodes = root.querySelectorAll("[data-motion]");
    const observe = () => {
      observer.disconnect();
      nodes.forEach((el) => {
        if (document.hidden) el.removeAttribute("data-running");
        else observer.observe(el);
      });
    };
    observe();
    document.addEventListener("visibilitychange", observe);
    return () => {
      observer.disconnect();
      document.removeEventListener("visibilitychange", observe);
    };
  }, [enabled]);
  return ref;
}
