"use client";

import type { ReactNode } from "react";
import { FINE_POINTER_QUERY } from "@/lib/motion";

export function TiltCard({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <div className={className + " motion-safe:transition-transform motion-safe:duration-200 motion-reduce:transform-none!"}
    onPointerMove={event => {
      if (event.pointerType !== "mouse" || !matchMedia(FINE_POINTER_QUERY).matches) return;
      const box = event.currentTarget.getBoundingClientRect();
      const x = (event.clientX - box.left) / box.width - .5;
      const y = (event.clientY - box.top) / box.height - .5;
      event.currentTarget.style.transform = `perspective(1100px) rotateX(${-y * 4}deg) rotateY(${x * 4}deg)`;
    }}
    onPointerLeave={event => event.currentTarget.style.removeProperty("transform")}
    onPointerCancel={event => event.currentTarget.style.removeProperty("transform")}>
    {children}
  </div>;
}
