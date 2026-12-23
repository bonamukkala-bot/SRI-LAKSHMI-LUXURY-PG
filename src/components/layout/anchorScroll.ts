const reduced = "(prefers-reduced-motion: reduce)";
let frame = 0;

export function cancelJourney() {
  cancelAnimationFrame(frame);
  frame = 0;
}

function arrive(target: HTMLElement, focus: boolean) {
  const heading = target.querySelector<HTMLElement>("h1,h2,h3");
  if (focus) {
    const destination = target.id === "main-content" ? target : heading ?? target;
    if (!destination.hasAttribute("tabindex")) destination.tabIndex = -1;
    destination.focus({ preventScroll: true });
  }
  if (!heading || matchMedia(reduced).matches) return;
  heading.classList.remove("anchor-arrival");
  heading.classList.add("anchor-arrival");
  heading.addEventListener("animationend", () => heading.classList.remove("anchor-arrival"), { once: true });
}

// Only explicit same-document links use a timed journey. Wheel, touch, keys
// and history restoration stay under browser control.
export function scrollToSection(target: HTMLElement | null, focus = false, instant = false) {
  cancelJourney();
  const start = window.scrollY;
  const root = document.documentElement;
  const top = target ? target.getBoundingClientRect().top + start : 0;
  let offset = parseFloat(getComputedStyle(root).scrollPaddingTop) || 0;
  // The compact header retracts going down and returns going up. Preserve
  // the current offset when a direct fragment has already landed.
  const header = document.querySelector("header");
  if (!instant && header && innerWidth < 1024 && Math.abs(top - start - offset) > 1) {
    const tabs = document.querySelector<HTMLElement>("[data-section-nav]")?.offsetHeight ?? 0;
    if (top - start > header.offsetHeight + tabs) offset = tabs;
    else if (top - start < tabs) offset = tabs + header.offsetHeight;
  }
  const end = Math.max(0, Math.min(root.scrollHeight - innerHeight, top - offset));
  const distance = end - start;
  const duration = Math.min(1100, 600 + Math.abs(distance) / 8);
  const begin = performance.now();
  function tick(now: number) {
    const progress = Math.max(0, Math.min(1, (now - begin) / duration));
    window.scrollTo({ top: start + distance * (1 - (1 - progress) ** 3), behavior: "instant" });
    if (progress < 1) frame = requestAnimationFrame(tick);
    else {
      frame = 0;
      if (target) arrive(target, focus);
    }
  }
  if (instant || Math.abs(distance) < 2 || matchMedia(reduced).matches) tick(begin + duration);
  else frame = requestAnimationFrame(tick);
}

export function observeAnchors() {
  const events = new AbortController();
  const { signal } = events;
  const initial = location.hash;
  let interrupted = false;
  function interrupt() {
    interrupted = true;
    cancelJourney();
  }
  for (const event of ["wheel", "touchstart", "pointerdown", "keydown", "popstate", "pagehide"]) {
    window.addEventListener(event, interrupt, { passive: true, capture: true, signal });
  }
  matchMedia(reduced).addEventListener("change", interrupt, { signal });
  document.addEventListener("click", event => {
    if (event.defaultPrevented || event.button || event.ctrlKey || event.metaKey || event.altKey || event.shiftKey) return;
    const link = event.target instanceof Element && event.target.closest<HTMLAnchorElement>('a[href^="#"]');
    if (!link || link.target || link.hasAttribute("download") || link.closest("dialog")) return;
    const target = document.getElementById(link.hash.slice(1));
    if (!target) return;
    event.preventDefault();
    if (location.hash !== link.hash) history.pushState(null, "", link.hash);
    scrollToSection(target, !link.dataset.section || event.detail === 0);
  }, { signal });

  const navigation = performance.getEntriesByType("navigation")[0] as PerformanceNavigationTiming | undefined;
  if (initial && navigation?.type !== "back_forward") {
    requestAnimationFrame(() => document.fonts.ready.then(() => {
      if (signal.aborted || interrupted || location.hash !== initial) return;
      const target = document.getElementById(initial.slice(1));
      if (target) scrollToSection(target, false, true);
    }));
  }
  return () => {
    events.abort();
    cancelJourney();
  };
}
