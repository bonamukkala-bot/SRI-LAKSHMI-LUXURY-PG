"use client";
import { useState, useRef } from "react";
import { MapPin, Copy, Check, ArrowUpRight } from "lucide-react";
import { useLanguage } from "@/components/useLanguage";
import { actions } from "@/data/pgActions";
import { useEntrance } from "./useEntrance";

type Props = {
  name: string;
  address: string;
  destination: string;
  directions: string;
  title: string;
  label: string;
};

export function PgMap({
  name,
  address,
  destination,
  directions,
  title,
  label,
}: Props) {
  const { t } = useLanguage();
  const root = useEntrance<HTMLDivElement>();
  const [loaded, setLoaded] = useState(false);
  const [copied, setCopied] = useState(false);
  const timer = useRef<number>(0);
  async function copy() {
    try {
      await navigator.clipboard.writeText(address);
    } catch {
      const element = root.current?.querySelector("address");
      if (element) window.getSelection()?.selectAllChildren(element);
      return;
    }
    setCopied(true);
    clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setCopied(false), 2000);
  }
  return (
    <div ref={root} className="pg-map">
      <div data-motion className="atlas">
        <div className="atlas-window" data-loaded={loaded}>
          <div aria-hidden className="streets">
            <MapPin size={42} />
          </div>
          <iframe
            loading="lazy"
            title={title}
            src={`https://www.google.com/maps?q=${destination}&z=18&output=embed`}
            onLoad={() => setLoaded(true)}
          />
        </div>
      </div>
      <div
        data-motion
        className="pg-ticket mt-4 flex flex-wrap items-center gap-4 rounded-3xl p-5 sm:p-7"
      >
        <span className="beacon grid size-12 place-items-center rounded-full bg-white text-accent">
          <MapPin aria-hidden />
        </span>
        <div className="min-w-0 flex-[1_1_17rem]">
          <p className="text-lg font-bold text-accent">{name}</p>
          <address className="mt-1 text-sm leading-relaxed not-italic">
            {address}
          </address>
          <button
            type="button"
            onClick={copy}
            aria-live="polite"
            className="inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-accent"
          >
            {copied ? <Check size={16} /> : <Copy size={16} />}
            {t(copied ? actions.copied : actions.copy)}
          </button>
        </div>
        <div className="grid w-full gap-1 text-center text-sm font-semibold text-accent sm:w-auto">
          <a className="pg-go" href={directions}>
            {label}
            <ArrowUpRight size={19} />
          </a>
          <a
            className="py-3 underline underline-offset-4"
            href={`https://www.google.com/maps/search/?api=1&query=${destination}`}
          >
            {t(actions.maps)}
          </a>
        </div>
      </div>
    </div>
  );
}
