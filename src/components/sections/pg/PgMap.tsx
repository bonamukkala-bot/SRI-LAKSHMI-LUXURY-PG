"use client";
import { useEffect, useState, useRef } from "react";
import { MapPin, Copy, Check, Navigation, LocateFixed, MessageCircle } from "lucide-react";
import { useLanguage } from "@/components/useLanguage";
import { commuteCopy } from "@/data/pg";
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
  const [satellite, setSatellite] = useState(false);
  const share = encodeURIComponent(`${name} https://www.google.com/maps/search/?api=1&query=${destination}`);
  const [loaded, setLoaded] = useState(false);
  const [copied, setCopied] = useState(false);
  const timer = useRef<number>(0);
  useEffect(() => () => clearTimeout(timer.current), []);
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
      <div className="mb-3 ml-auto flex w-fit rounded-full bg-accent-soft p-1 text-sm font-semibold text-accent">
        {[commuteCopy.map, commuteCopy.satellite].map((mode, index) => (
          <button key={mode} type="button" aria-pressed={satellite === Boolean(index)}
            className="min-h-11 rounded-full px-5 aria-pressed:bg-accent aria-pressed:text-white"
            onClick={() => {
              if (satellite === Boolean(index)) return;
              setLoaded(false);
              setSatellite(Boolean(index));
            }}>
            {t(mode)}
          </button>
        ))}
      </div>
      <div data-motion className="atlas">
        <div className="atlas-window" data-loaded={loaded}>
          <div aria-hidden className="streets">
            <MapPin size={42} />
          </div>
          <iframe
            key={String(satellite)}
            loading="lazy"
            title={title}
            src={`https://www.google.com/maps?q=${destination}&z=18&output=embed${satellite ? "&t=k" : ""}`}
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
        </div>
        <div className="grid w-full gap-3 text-sm sm:grid-cols-2 xl:grid-cols-[1fr_1.5fr_1.25fr_1fr]">
          <a className="pg-go" href={directions}>
            <Navigation size={18} aria-hidden />{label}
          </a>
          <a className="pg-go" href={`https://www.google.com/maps/dir/?api=1&destination=${destination}`}>
            <LocateFixed size={18} aria-hidden />{t(commuteCopy.current)}
          </a>
          <a className="pg-go" href={`https://wa.me/?text=${share}`} target="_blank" rel="noopener noreferrer">
            <MessageCircle size={18} aria-hidden />{t(commuteCopy.share)}
          </a>
          <button type="button" onClick={copy} aria-live="polite" className="pg-go">
            {copied ? <Check size={18} aria-hidden /> : <Copy size={18} aria-hidden />}
            {t(copied ? actions.copied : actions.copy)}
          </button>
        </div>
      </div>
    </div>
  );
}
