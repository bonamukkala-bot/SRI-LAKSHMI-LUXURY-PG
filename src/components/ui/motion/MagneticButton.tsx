"use client";

import { useEffect, useRef, type PointerEvent, type ReactNode } from "react";
import { useFinePointer } from "@/lib/motion";
import s from "./motion.module.css";

export interface MagneticButtonProps {
  children: ReactNode;
  /** Maximum pull distance in pixels (kept subtle by default). */
  strength?: number;
  className?: string;
}

/** Pulls its child slightly toward the pointer on desktop fine-pointer devices only. */
export function MagneticButton({ children, strength = 7, className = "" }: MagneticButtonProps) {
  const enabled = useFinePointer();
  const ref = useRef<HTMLSpanElement>(null);
  const rafRef = useRef(0);

  useEffect(() => {
    const element = ref.current;
    return () => {
      cancelAnimationFrame(rafRef.current);
      element?.style.removeProperty("transform");
      element?.removeAttribute("data-engaged");
    };
  }, [enabled]);

  const onMove = (event: PointerEvent<HTMLSpanElement>) => {
    if (!enabled || event.pointerType !== "mouse" || !ref.current) return;
    const node = ref.current;
    if (rafRef.current) cancelAnimationFrame(rafRef.current);
    rafRef.current = requestAnimationFrame(() => {
      const rect = node.getBoundingClientRect();
      const dx = (event.clientX - (rect.left + rect.width / 2)) / (rect.width / 2);
      const dy = (event.clientY - (rect.top + rect.height / 2)) / (rect.height / 2);
      const x = Math.max(-strength, Math.min(strength, dx * strength));
      const y = Math.max(-strength, Math.min(strength, dy * strength));
      node.dataset.engaged = "true";
      node.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0)`;
    });
  };

  const onLeave = () => {
    if (rafRef.current) cancelAnimationFrame(rafRef.current);
    const node = ref.current;
    if (!node) return;
    delete node.dataset.engaged;
    node.style.transform = "";
  };

  return (
    <span
      ref={ref}
      className={`${s.magnetic} ${className}`.trim()}
      onPointerMove={enabled ? onMove : undefined}
      onPointerLeave={enabled ? onLeave : undefined}
    >
      {children}
    </span>
  );
}
