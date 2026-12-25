import { useId, type SVGProps } from "react";
import { brandColors } from "@/data/brand";

export interface LotusMarkProps extends SVGProps<SVGSVGElement> {
  size?: number;
  /** Marks petals (center first via data-lotus-tier) and adds a gold gradient wash layer for intro animations. */
  draw?: boolean;
}

const PETALS: ReadonlyArray<{ tier: number; d: string }> = [
  // Center petal (draws first)
  { tier: 0, d: "M50 17 C40 32 38 49 50 66 C62 49 60 32 50 17 Z" },
  // Inner pair
  { tier: 1, d: "M50 66 C36 56 29 41 32 27 C40 34 46 46 50 66 Z" },
  { tier: 1, d: "M50 66 C64 56 71 41 68 27 C60 34 54 46 50 66 Z" },
  // Middle pair
  { tier: 2, d: "M49 66 C32 62 20 50 18 36 C28 40 39 49 49 66 Z" },
  { tier: 2, d: "M51 66 C68 62 80 50 82 36 C72 40 61 49 51 66 Z" },
  // Outer base pair (completes 7 symmetric petals)
  { tier: 3, d: "M48 67 C30 70 15 64 11 53 C22 53 35 57 48 67 Z" },
  { tier: 3, d: "M52 67 C70 70 85 64 89 53 C78 53 65 57 52 67 Z" },
];

/**
 * Original, symmetric 7-petal line-art lotus mark using currentColor.
 * Supports staggered petal-by-petal stroke-dashoffset draw-on and a warm gold gradient wash.
 */
export function LotusMark({
  size = 64,
  draw = false,
  className = "",
  "aria-hidden": ariaHidden = true,
  ...rest
}: LotusMarkProps) {
  const gradId = useId();

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 100 100"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.7}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden={ariaHidden}
      focusable="false"
      className={className}
      {...rest}
    >
      {draw && (
        <defs>
          <linearGradient id={gradId} x1="50%" y1="0%" x2="50%" y2="100%">
            <stop offset="0%" stopColor={brandColors.lightGold} stopOpacity="0.95" />
            <stop offset="55%" stopColor={brandColors.gold} stopOpacity="0.72" />
            <stop offset="100%" stopColor={brandColors.gold} stopOpacity="0.22" />
          </linearGradient>
        </defs>
      )}

      {/* Optional warm gold gradient wash layer faded in during step 3 */}
      {draw && (
        <g data-lotus-fill="true" stroke="none" style={{ opacity: 0 }}>
          {PETALS.map((petal, i) => (
            <path key={`fill-${i}`} d={petal.d} fill={`url(#${gradId})`} />
          ))}
        </g>
      )}

      {/* 7 separate symmetric petal paths (center petal = tier 0) */}
      {PETALS.map((petal, i) => (
        <path
          key={`stroke-${i}`}
          d={petal.d}
          {...(draw
            ? {
                pathLength: 1,
                "data-lotus-stroke": "true",
                "data-lotus-tier": String(petal.tier),
              }
            : {})}
        />
      ))}

      {/* Lower cradle & delicate stem flourish */}
      <path
        d="M27 74 C38 80 62 80 73 74"
        {...(draw ? { pathLength: 1, "data-lotus-stroke": "true", "data-lotus-tier": "4" } : {})}
      />
      <path
        d="M39 83 C46 86.5 54 86.5 61 83"
        {...(draw ? { pathLength: 1, "data-lotus-stroke": "true", "data-lotus-tier": "4" } : {})}
      />

      {/* Crown flame dot */}
      <circle
        cx="50"
        cy="10"
        r="2.1"
        fill="currentColor"
        stroke="none"
        data-lotus-dot={draw ? "true" : undefined}
      />
    </svg>
  );
}
