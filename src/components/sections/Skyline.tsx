export function Skyline() {
  return (
    <svg aria-hidden viewBox="0 0 1440 260" className="pointer-events-none absolute inset-x-0 bottom-0 -z-10 w-full text-brand/35" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinejoin="round">
      <defs>
        <g id="minaret">
          <path d="M-12 0v-87l-5-7h34l-5 7V0M-10-94v-27l-5-6h30l-5 6v27M-9-127v-25l-5-5h28l-5 5v25M-11-157q-5-10 11-21 16 11 11 21M0-178v-10M-12-84h24M-12-76h24M-12-20h24M-10-115h20M-9-147H9"/>
          <path d="M-5-25v-38q5-11 10 0v38zM-4-99v-9q4-7 8 0v9z"/>
        </g>
        <g id="arch"><path d="M0 0v-10q5-10 10 0V0z"/></g>
        <g id="birds"><path d="M0 0q9-1 15 7 2-9 13-12m9-9q6 0 10 5 4-8 11-8"/></g>
      </defs>
      <circle cx="170" cy="135" r="112" fill="#edc998" fillOpacity=".25" stroke="none"/>
      <use href="#birds" x="269" y="74"/><use href="#birds" x="1110" y="121"/>
      <g transform="translate(117 230)">
        <use href="#minaret"/><use href="#minaret" x="106"/>
        <path d="M12-89h82M12-84h82M12-60h82M12-55h82M12 0h10v-7Q22-35 53-49 84-35 84-7V0h10M12-8Q12-40 53-55 94-40 94-8"/>
        {Array.from({length: 6}, (_, i) => <use key={i} href="#arch" x={15+i*13} y="-63"/>)}
      </g>
      <path d="M0 230h105m130 0h47v-25h8q-4-20 25-34 29 14 25 34h8v25h46v-16h43v16h45M0 205h90v25M10 205q0-24 35-37 35 13 35 37m-35-37v-12M315 171v-11"/>
      {[0,1,2,3,4].map(i => <use key={i} href="#arch" x={8+i*16} y="227"/>)}
      <path d="M960 230h91v-35h34v35h34v-69h56v69h28V99l63-33v164h25V126h44v104h26V94h46v136h33M1203 113l63-33M1235 97v133M1384 94V65"/>
      {Array.from({length: 10}, (_, i) => <path key={i} d={`M1203 ${122+i*11}h63m95 0h46`}/>)}
      <path d="M995 230Q1170 220 1320 144Q1380 210 1440 216M1320 230V144M1329 230l-9-86-9 86M1230 230v-49m-45 49v-33m-45 33v-20m247 20v-32M0 243h1440" />
    </svg>
  );
}
