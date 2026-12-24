"use client";

import { useEffect, useRef } from "react";
import { FINE_POINTER_QUERY } from "@/lib/motion";
import s from "./motion.module.css";

const INTERACTIVE = 'a,button,[role="tab"],[role="button"],input,select,textarea,summary,[data-cursor="grow"]';

/** Desktop fine-pointer-only subtle dot cursor that expands over interactive controls. */
export function CustomCursor() {
  const rootRef = useRef<HTMLDivElement>(null);
  const dotRef = useRef<HTMLSpanElement>(null);
  const ringRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const root = rootRef.current;
    const dot = dotRef.current;
    const ring = ringRef.current;
    if (!root || !dot || !ring) return;

    const mql = window.matchMedia(FINE_POINTER_QUERY);
    let active = false;
    let rafId = 0;
    let x = -100;
    let y = -100;
    let rx = -100;
    let ry = -100;
    let hovered = false;

    const tick = () => {
      rafId = 0;
      rx += (x - rx) * 0.24;
      ry += (y - ry) * 0.24;
      dot.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0) scale(${hovered ? 1.45 : 1})`;
      ring.style.transform = `translate3d(${rx.toFixed(1)}px, ${ry.toFixed(1)}px, 0) scale(${hovered ? 1.55 : 1})`;
      if (Math.abs(x - rx) > 0.3 || Math.abs(y - ry) > 0.3) {
        rafId = requestAnimationFrame(tick);
      }
    };

    const schedule = () => {
      if (!rafId) rafId = requestAnimationFrame(tick);
    };

    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      x = e.clientX;
      y = e.clientY;
      root.dataset.visible = "true";
      hovered = Boolean((e.target as Element | null)?.closest?.(INTERACTIVE));
      root.dataset.active = String(hovered);
      schedule();
    };

    const onLeave = () => {
      delete root.dataset.visible;
    };

    const sync = () => {
      const next = mql.matches && !document.hidden;
      if (next === active) return;
      active = next;
      root.dataset.ready = String(active);
      if (active) {
        window.addEventListener("pointermove", onMove, { passive: true });
        document.addEventListener("pointerleave", onLeave);
      } else {
        window.removeEventListener("pointermove", onMove);
        document.removeEventListener("pointerleave", onLeave);
        delete root.dataset.visible;
        if (rafId) {
          cancelAnimationFrame(rafId);
          rafId = 0;
        }
      }
    };

    sync();
    mql.addEventListener("change", sync);
    document.addEventListener("visibilitychange", sync);

    return () => {
      mql.removeEventListener("change", sync);
      document.removeEventListener("visibilitychange", sync);
      window.removeEventListener("pointermove", onMove);
      document.removeEventListener("pointerleave", onLeave);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <div ref={rootRef} className={s.cursorRoot} aria-hidden="true">
      <span ref={ringRef} className={s.cursorRing} />
      <span ref={dotRef} className={s.cursorDot} />
    </div>
  );
}
