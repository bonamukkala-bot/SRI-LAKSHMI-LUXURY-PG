import s from "./RoomsPricing.module.css";

export function RoomLayout({ count }: { count: number }) {
  const columns = count === 4 ? 2 : count;
  const scale = count === 4 ? 0.68 : 1;
  return (
    <svg className={s.layout} viewBox="0 0 240 180" fill="none" stroke="currentColor"
      strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <rect x="24" y="14" width="192" height="152" rx="13" fill="white" fillOpacity=".65" />
      <path d="M92 14h56M104 166h32" stroke="var(--accent-soft)" strokeWidth="5" />
      <path d="M92 11h56v6H92zM104 166v-32" />
      <path d="M104 134a32 32 0 0 1 32 32" strokeDasharray="3 4" strokeWidth="1.4" />
      {Array.from({ length: count }, (_, i) => {
        const x = 120 + (i % columns - (columns - 1) / 2) * (count === 4 ? 94 : 56);
        const y = count === 4 ? 29 + Math.floor(i / columns) * 66 : 45;
        return (
          <g key={i} transform={`translate(${x} ${y}) scale(${scale})`}>
            <g className={s.bed} style={{ animationDelay: 120 + i * 95 + "ms" }}>
              <rect x="-20" width="40" height="82" rx="6" fill="var(--accent-soft)" />
              <rect x="-14" y="6" width="28" height="14" rx="4" fill="white" strokeWidth="1.4" />
              <path d="M-19 27h38v49q0 5-5 5h-28q-5 0-5-5z" fill="currentColor" fillOpacity=".2" stroke="none" />
              <path d="M-20 27h40m-40 6h40" strokeWidth="1.4" />
            </g>
          </g>
        );
      })}
    </svg>
  );
}
