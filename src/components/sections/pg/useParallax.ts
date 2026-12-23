import { useEffect, useRef } from "react";

export function useParallax(enabled: boolean) {
  const ref = useRef<HTMLImageElement>(null);
  useEffect(() => {
    const image = ref.current;
    const box = image?.parentElement;
    if (!enabled || !image || !box) return;

    const media = matchMedia("(min-width: 768px) and (prefers-reduced-motion: no-preference)");
    let frame = 0;
    const update = () => {
      frame = 0;
      const { top, height } = box.getBoundingClientRect();
      const progress = (innerHeight - top) / (innerHeight + height);
      const offset = 24 * Math.min(1, Math.max(0, progress)) - 12;
      image.style.transform = `translateY(${offset}px) scale(${1 + 26 / height})`;
    };
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    const stop = () => {
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      cancelAnimationFrame(frame);
      frame = 0;
    };
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting || !media.matches) return stop();
      schedule();
      window.addEventListener("scroll", schedule, { passive: true });
      window.addEventListener("resize", schedule);
    }, { rootMargin: "80px" });
    const reset = () => {
      stop();
      observer.disconnect();
      image.style.transform = "";
      if (media.matches) observer.observe(box);
    };
    reset();
    media.addEventListener("change", reset);
    return () => {
      stop();
      observer.disconnect();
      media.removeEventListener("change", reset);
    };
  }, [enabled]);
  return ref;
}
