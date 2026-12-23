// The first observer delivery only arms off-screen content. No initial
// opacity styles, so the server-rendered page stays readable throughout.
export function observeSections() {
  const main = document.querySelector("main");
  if (!main) return () => {};
  const reduced = matchMedia("(prefers-reduced-motion: reduce)");
  const animations = new Set<Animation>();
  const seen = new WeakSet<Element>();
  const armed = new WeakSet<Element>();
  const selector = [
    "section h2 > .heading-inner", "section .grid > article", "section .grid > .reveal",
    "section ol > li", "section ul > li:has(blockquote)", "section form > fieldset", "section form > button", "[data-location=final_cta] .flex",
    "section .divide-y > div", "#amenities .grid > div", "#food .grid > div",
    "section [data-photo]", "section .reveal > p", "section .reveal > .flex",
    "#location .reveal > div", "[data-location='contact_page'] article",
    "[data-location='gallery_page'] [data-photo]",
  ].join(",");
  function play(target: Element) {
    const title = target.matches(".heading-inner");
    const group = target.closest("section")?.id;
    const index = target.parentElement ? Array.prototype.indexOf.call(target.parentElement.children, target) : 0;
    const signature = title ? "translateY(110%)"
      : group === "rooms" ? `translateY(16px) rotate(${index % 2 ? 1.4 : -1.4}deg)`
      : group === "amenities" ? "translateY(10px) scale(.96)"
      : group === "food" ? "translate(-9px,10px)"
      : group === "location" ? "translateY(12px) scale(.99)"
      : group === "faqs" ? "translate(6px,8px)"
      : target.matches("[data-photo]") ? "translateY(14px) scale(.975)"
      : target.matches("fieldset") ? "translateY(18px)"
      : target.matches("article") ? "translateY(14px) scale(.985)"
      : target.matches("li:has(blockquote)") ? "translate(12px,8px)"
      : target.matches(".reveal") ? `translateY(12px) rotate(${index % 2 ? .65 : -.65}deg)`
      : target.matches(".flex") ? "translateY(8px) scale(.97)"
      : "translateY(12px)";
    const animation = target.animate([
      { opacity: title ? 1 : 0, transform: signature },
      { opacity: 1, transform: "none" },
    ], { duration: 440, delay: title ? 0 : 55 + index % 4 * 55, easing: "cubic-bezier(.18,.72,.26,1)", fill: "backwards" });
    animations.add(animation);
    animation.onfinish = animation.oncancel = () => animations.delete(animation);
  }
  const observer = new IntersectionObserver(entries => {
    for (const entry of entries) {
      const target = entry.target;
      if (!armed.has(target) && entry.boundingClientRect.top >= innerHeight) {
        armed.add(target);
        continue;
      }
      if (armed.has(target) && !entry.isIntersecting) continue;
      observer.unobserve(target);
      if (armed.has(target) && !reduced.matches && !target.matches(":focus-within")) play(target);
    }
  });
  function scan() {
    main!.querySelectorAll(selector).forEach(target => {
      if (seen.has(target) || target.closest("#overview,#hero,dialog,[data-gallery-viewer]")) return;
      seen.add(target);
      observer.observe(target);
    });
  }
  function finish() {
    for (const animation of animations) animation.cancel();
    animations.clear();
  }
  scan();
  const changes = new MutationObserver(scan);
  const tabs = main.querySelector('[role="tablist"]');
  if (tabs?.parentElement) changes.observe(tabs.parentElement, { childList: true, subtree: true });
  reduced.addEventListener("change", finish);
  main.addEventListener("focusin", finish);
  return () => {
    observer.disconnect();
    changes.disconnect();
    reduced.removeEventListener("change", finish);
    main.removeEventListener("focusin", finish);
    finish();
  };
}
