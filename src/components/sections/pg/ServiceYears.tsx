"use client";

import { useLanguage } from "@/components/useLanguage";

import { useEffect, useRef, useState } from "react";
import { serviceSuffix } from "@/data/pg";
import { serviceYears } from "@/lib/serviceYears";

export function ServiceYears({ opened, initial }: { opened: string; initial: number }) {
  const { t } = useLanguage();
  const ref = useRef<HTMLSpanElement>(null);
  const [value, setValue] = useState(initial);

  useEffect(() => {
    const motion = matchMedia("(prefers-reduced-motion: reduce), (max-width: 767px)");
    let frame = 0;
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      observer.disconnect();
      // Recalculate on the client between static exports.
      const years = serviceYears(opened);
      const start = performance.now();
      function tick(now: number) {
        const progress = Math.min(1, Math.max(0, (now - start) / 1200));
        setValue(Math.round(years * (1 - (1 - progress) ** 2)));
        if (progress < 1) frame = requestAnimationFrame(tick);
      }
      if (motion.matches) setValue(years);
      else tick(start);
    });
    function finish() {
      cancelAnimationFrame(frame);
      setValue(serviceYears(opened));
    }
    if (ref.current) observer.observe(ref.current);
    motion.addEventListener("change", finish);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
      motion.removeEventListener("change", finish);
    };
  }, [opened]);

  return (
    <span ref={ref}>
      <span className="inline-block text-right tabular-nums" style={{ width: `${String(initial).length}ch` }}>{value}</span>
      {t(serviceSuffix)}
    </span>
  );
}
