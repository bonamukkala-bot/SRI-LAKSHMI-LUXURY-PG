"use client";

import type { ReactNode } from "react";
import { Reveal } from "./motion";

/** Backward-compatible wrapper delegating to the shared Phase A Reveal primitive. */
export function ScrollReveal({
  children,
  delay = 0,
  className,
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
}) {
  return (
    <Reveal variant="rise" delay={delay} duration={0.45} y={12} className={className} respectSectionScope>
      {children}
    </Reveal>
  );
}
