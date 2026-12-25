import type { SVGProps } from "react";

export interface LotusMarkProps extends SVGProps<SVGSVGElement> {
  size?: number;
  /** Marks each stroke with data-lotus-stroke for stroke-dashoffset draw-on animations. */
  draw?: boolean;
}

/**
 * Original, symmetric line-art lotus mark using currentColor.
 * Designed for stroke-dashoffset draw-on animations and decorative brand accents.
 */
export function LotusMark({
  size = 64,
  draw = false,
  className = "",
  "aria-hidden": ariaHidden = true,
  ...rest
}: LotusMarkProps) {
  const strokeProps = draw ? { pathLength: 1, "data-lotus-stroke": "true" } : {};

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 100 100"
      fill="none"
      stroke="currentColor"
      strokeWidth={2.2}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden={ariaHidden}
      focusable="false"
      className={className}
      {...rest}
    >
      {/* Center petal */}
      <path
        d="M50 18 C40 33 38 50 50 66 C62 50 60 33 50 18 Z"
        {...strokeProps}
      />
      {/* Inner left & right petals */}
      <path
        d="M50 66 C34 57 26 42 30 27 C38 34 45 45 50 66 Z"
        {...strokeProps}
      />
      <path
        d="M50 66 C66 57 74 42 70 27 C62 34 55 45 50 66 Z"
        {...strokeProps}
      />
      {/* Outer left & right petals */}
      <path
        d="M49 67 C31 66 17 55 15 41 C26 44 37 51 49 67 Z"
        {...strokeProps}
      />
      <path
        d="M51 67 C69 66 83 55 85 41 C74 44 63 51 51 67 Z"
        {...strokeProps}
      />
      {/* Lower cradle & delicate stem flourish */}
      <path
        d="M26 73 C37 79 63 79 74 73"
        {...strokeProps}
      />
      <path
        d="M38 82 C45 86 55 86 62 82"
        {...strokeProps}
      />
      {/* Crown dot */}
      <circle cx="50" cy="11" r="2" fill="currentColor" stroke="none" data-lotus-dot={draw ? "true" : undefined} />
    </svg>
  );
}
