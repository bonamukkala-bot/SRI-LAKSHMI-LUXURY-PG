"use client";

import { useEffect, useState, type ReactNode } from "react";
import { useEntrance } from "../sections/pg/useEntrance";

export function ClosingMotion({ children }: { children: ReactNode }) {
  const ref = useEntrance<HTMLDivElement>();
  return <div ref={ref}>{children}</div>;
}

// Refresh the year even if the static export was built last year.
export function CopyrightYear({ year }: { year: number }) {
  const [current, setCurrent] = useState(year);
  useEffect(() => {
    const refresh = () => setCurrent(new Date().getFullYear());
    refresh();
    window.addEventListener("pageshow", refresh);
    return () => window.removeEventListener("pageshow", refresh);
  }, []);
  return current;
}
