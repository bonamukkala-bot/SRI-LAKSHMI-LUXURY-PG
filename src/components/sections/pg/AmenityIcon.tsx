import type { groups } from "@/data/amenities";
import s from "./AmenitiesGrid.module.css";

export type AmenityIconKey = (typeof groups)[number]["icons"][number];

/** Custom inline single-line SVG icons with CSS-driven signature animations (no SMIL). */
export function AmenityIcon({ icon }: { icon: AmenityIconKey }) {
  const shared = {
    viewBox: "0 0 40 40",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 2,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
    "aria-hidden": true as const,
    className: s.svg,
  };

  switch (icon) {
    case "Wifi":
      return (
        <svg {...shared}>
          <path className={s.wifiArc3} d="M6.5 16.5a19.5 19.5 0 0 1 27 0" />
          <path className={s.wifiArc2} d="M11 21.2a13 13 0 0 1 18 0" />
          <path className={s.wifiArc1} d="M15.6 25.8a6.6 6.6 0 0 1 8.8 0" />
          <circle className={s.wifiDot} cx="20" cy="30.5" r="2" fill="currentColor" stroke="none" />
        </svg>
      );
    case "Zap":
      return (
        <svg {...shared}>
          <circle className={s.boltHalo} cx="20" cy="20" r="13" strokeWidth="1.5" strokeDasharray="3 4" />
          <path
            className={s.bolt}
            d="M22.5 7 11.5 22h8.2l-2.2 11 11-15h-8.2l2.2-11Z"
            fill="currentColor"
            fillOpacity="0.14"
          />
        </svg>
      );
    case "Brush":
      return (
        <svg {...shared}>
          <g className={s.broom}>
            <path d="M27.5 8.5 17 20.5" strokeWidth="2.4" />
            <path d="M13 19.5 20.5 26" />
            <path
              d="M12.5 20.5c-2.5 3-3.5 6.8-3.8 10.5 4.2-.2 7.8-1.4 11-4.8"
              fill="currentColor"
              fillOpacity="0.12"
            />
            <path d="M11.8 26.8c2-.5 3.6-1.4 5-2.8" strokeWidth="1.5" />
          </g>
          <path className={s.spark1} d="M31 15v5M28.5 17.5h5" strokeWidth="1.8" />
          <path className={s.spark2} d="M29 26v4M27 28h4" strokeWidth="1.6" />
        </svg>
      );
    case "Droplets":
      return (
        <svg {...shared}>
          <ellipse className={s.ripple} cx="20" cy="31.5" rx="9" ry="2.6" strokeWidth="1.6" />
          <path
            className={s.drop}
            d="M20 8c4.6 6.2 7.2 10 7.2 13.6a7.2 7.2 0 1 1-14.4 0C12.8 18 15.4 14.2 20 8Z"
            fill="currentColor"
            fillOpacity="0.14"
          />
          <path className={s.dropGlint} d="M17.2 21.8a3.2 3.2 0 0 0 2.5 3.1" strokeWidth="1.6" />
        </svg>
      );
    case "Cctv":
      return (
        <svg {...shared}>
          <path d="M7 11v12M7 17h5" strokeWidth="2.2" />
          <g className={s.cctvHead}>
            <rect x="12" y="13" width="18" height="10" rx="2.2" transform="rotate(14 21 18)" fill="currentColor" fillOpacity="0.12" />
            <path d="M29.5 18.8 33.8 20l-1.4 5-4.3-1.2" />
            <circle className={s.cctvDot} cx="17" cy="17.2" r="1.4" fill="currentColor" stroke="none" />
          </g>
          <path d="M7 23h3" strokeWidth="2" />
        </svg>
      );
    case "Motorbike":
      return (
        <svg {...shared}>
          <g className={s.bike}>
            <g className={s.wheelBack}>
              <circle cx="11.5" cy="26.5" r="5.5" />
              <path d="M11.5 21v11M6 26.5h11" strokeWidth="1.3" opacity="0.6" />
            </g>
            <g className={s.wheelFront}>
              <circle cx="29" cy="26.5" r="5.5" />
              <path d="M29 21v11M23.5 26.5h11" strokeWidth="1.3" opacity="0.6" />
            </g>
            <path d="M11.5 26.5 16 17h7l5.8 9.5M18 17l-2.5-3.5M23 17l2.5-5.5h4" />
            <path d="M14.5 19h8.2" strokeWidth="2.4" />
          </g>
          <path d="M5 33h30" strokeWidth="1.5" opacity="0.35" />
        </svg>
      );
    case "WashingMachine":
      return (
        <svg {...shared}>
          <rect x="8" y="6.5" width="24" height="27" rx="3.2" fill="currentColor" fillOpacity="0.08" />
          <path d="M8 12.5h24" strokeWidth="1.6" />
          <circle cx="12.5" cy="9.5" r="1" fill="currentColor" stroke="none" />
          <circle cx="16.5" cy="9.5" r="1" fill="currentColor" stroke="none" />
          <path d="M24 9.5h4" strokeWidth="1.8" />
          <circle cx="20" cy="23" r="7.5" fill="rgba(255,255,255,0.88)" />
          <g className={s.drum}>
            <path d="M14.5 23c1.6-2.4 3.8-2.4 5.5 0s3.9 2.4 5.5 0" strokeWidth="1.7" />
            <circle cx="17.2" cy="19.5" r="1" fill="currentColor" stroke="none" />
            <circle cx="22.8" cy="26.4" r="1" fill="currentColor" stroke="none" />
          </g>
        </svg>
      );
    case "Shirt":
      return (
        <svg {...shared}>
          <circle cx="20" cy="7.5" r="1.4" fill="currentColor" stroke="none" />
          <g className={s.shirt}>
            <path d="M16 11a4 4 0 0 0 8 0" />
            <path d="M20 9v2" strokeWidth="1.6" />
            <path
              d="M16 11 8.5 14.5l2.2 6.8 3.8-1.4V32h11V19.9l3.8 1.4 2.2-6.8L24 11"
              fill="currentColor"
              fillOpacity="0.12"
            />
          </g>
        </svg>
      );
    case "Utensils":
      return (
        <svg {...shared}>
          <path className={s.steam1} d="M15 16c-1.5-2 1.5-4 0-6" strokeWidth="1.7" />
          <path className={s.steam2} d="M20 15c-1.5-2.2 1.5-4.4 0-6.5" strokeWidth="1.8" />
          <path className={s.steam3} d="M25 16c-1.5-2 1.5-4 0-6" strokeWidth="1.7" />
          <path d="M8.5 25a11.5 11.5 0 0 1 23 0Z" fill="currentColor" fillOpacity="0.13" />
          <path d="M6 28.5h28" strokeWidth="2.2" />
          <path d="M18.5 13.5h3" strokeWidth="2" />
        </svg>
      );
  }
}
