import type { ReactNode } from "react";

const c = { wall: "#f0fdfa", floor: "#ccfbf1", brand: "#0d9488", dark: "#115e59", ink: "#0f172a", white: "#ffffff", line: "#99d5cd", sun: "#f59e0b" };

const Plant = ({ x, y }: { x: number; y: number }) => (
  <g transform={`translate(${x} ${y})`}>
    <path d="M0 0C-34-18-38-62-26-88-6-66 2-34 0 0ZM0 0c30-14 42-50 34-78C10-62-2-32 0 0ZM0 0C-6-40-2-84 4-112 18-78 14-34 0 0Z" fill={c.brand} />
    <path d="M-24 0h48l-7 48h-34Z" fill={c.sun} />
  </g>
);

const Window = ({ x }: { x: number }) => (
  <g transform={`translate(${x} 80)`}>
    <rect width="210" height="170" rx="8" fill={c.white} stroke={c.line} strokeWidth="8" />
    <circle cx="158" cy="48" r="20" fill={c.sun} />
    <path d="M4 166v-40l50-44 44 36 40-26 68 48v26Z" fill={c.floor} />
    <path d="M105 4v162" stroke={c.line} strokeWidth="6" />
  </g>
);

const Cross = ({ x, y }: { x: number; y: number }) => (
  <path transform={`translate(${x} ${y})`} d="M-10-30h20v20h20v20H10v20h-20V10h-20v-20h20Z" fill={c.white} />
);

const scenes: Record<string, ReactNode> = {
  reception: (
    <>
      <rect x="330" y="70" width="300" height="110" rx="14" fill={c.brand} />
      <Cross x={390} y={125} />
      <path d="M450 110h140M450 138h96" stroke={c.white} strokeWidth="12" strokeLinecap="round" />
      <rect x="270" y="290" width="420" height="150" rx="14" fill={c.dark} />
      <rect x="250" y="274" width="460" height="26" rx="10" fill={c.white} stroke={c.line} strokeWidth="4" />
      <rect x="430" y="206" width="96" height="62" rx="6" fill={c.ink} /><path d="M478 268v10" stroke={c.ink} strokeWidth="10" />
      {[70, 150].map((x) => <g key={x}><rect x={x} y="312" width="68" height="70" rx="12" fill={c.brand} /><rect x={x - 4} y="374" width="76" height="24" rx="10" fill={c.dark} /><path d={`M${x + 8} 398v42M${x + 60} 398v42`} stroke={c.ink} strokeWidth="6" /></g>)}
      <Plant x={820} y={392} />
    </>
  ),
  exam: (
    <>
      <Window x={90} />
      <rect x="90" y="340" width="330" height="34" rx="14" fill={c.brand} />
      <path d="M100 340l36-58a16 16 0 0 1 14-8h36v66Z" fill={c.dark} />
      <path d="M126 374v66M384 374v66" stroke={c.ink} strokeWidth="10" />
      <rect x="560" y="310" width="290" height="20" rx="8" fill={c.dark} /><path d="M580 330v110M830 330v110" stroke={c.dark} strokeWidth="12" />
      <rect x="690" y="226" width="116" height="74" rx="6" fill={c.ink} /><path d="M704 264h22l10-20 14 36 10-16h32" fill="none" stroke="#2dd4bf" strokeWidth="5" />
      <rect x="600" y="92" width="96" height="116" rx="6" fill={c.white} stroke={c.line} strokeWidth="6" /><path d="M648 116v68M626 132h44M630 154h36" stroke={c.brand} strokeWidth="6" strokeLinecap="round" />
      <Plant x={500} y={392} />
    </>
  ),
  lab: (
    <>
      {[90, 250, 410].map((x) => <g key={x}><rect x={x} y="70" width="146" height="110" rx="8" fill={c.white} stroke={c.line} strokeWidth="6" /><path d={`M${x + 124} 112v26`} stroke={c.dark} strokeWidth="8" strokeLinecap="round" /></g>)}
      <rect x="70" y="316" width="820" height="24" rx="8" fill={c.dark} /><rect x="90" y="340" width="780" height="100" fill={c.white} stroke={c.line} strokeWidth="4" />
      <path d="M350 342v96M610 342v96" stroke={c.line} strokeWidth="4" />
      <path d="M650 312h130M664 308a70 70 0 0 0 90-104" fill="none" stroke={c.ink} strokeWidth="16" strokeLinecap="round" /><rect x="676" y="150" width="44" height="104" rx="10" transform="rotate(-20 698 202)" fill={c.brand} />
      {[170, 216, 262, 308].map((x, i) => <g key={x}><rect x={x} y="222" width="26" height="86" rx="13" fill={c.white} stroke={c.line} strokeWidth="5" /><rect x={x + 5} y={254 + i * 6} width="16" height={48 - i * 6} rx="8" fill={i % 2 ? c.sun : c.brand} /></g>)}
      <rect x="156" y="270" width="192" height="14" rx="6" fill={c.dark} />
      <path d="M460 214h50M470 214v36l-34 58h98l-34-58v-36" fill={c.white} stroke={c.line} strokeWidth="6" /><path d="m456 276-18 30h94l-18-30Z" fill={c.brand} />
    </>
  ),
  tele: (
    <>
      <rect x="230" y="66" width="500" height="250" rx="16" fill={c.ink} />
      <rect x="248" y="84" width="464" height="214" rx="8" fill={c.floor} />
      <circle cx="450" cy="160" r="38" fill="#e8b48f" /><path d="M411 158c-4-60 82-62 79 0-20-6-50-6-62-22-2 12-8 18-17 22Z" fill={c.ink} />
      <path d="M370 298c0-60 30-92 80-92s80 32 80 92Z" fill={c.white} /><path d="M424 210c0 44 52 44 52 0" fill="none" stroke={c.dark} strokeWidth="7" />
      <rect x="596" y="100" width="98" height="70" rx="6" fill={c.brand} /><circle cx="645" cy="126" r="13" fill={c.white} /><path d="M618 170c0-34 54-34 54 0Z" fill={c.white} />
      <circle cx="600" cy="270" r="15" fill="#b91c1c" /><circle cx="644" cy="270" r="15" fill={c.brand} />
      <rect x="250" y="370" width="460" height="22" rx="8" fill={c.dark} /><path d="M280 392v48M680 392v48" stroke={c.dark} strokeWidth="12" />
      <rect x="400" y="352" width="160" height="16" rx="6" fill={c.line} />
      <Plant x={130} y={392} /><Plant x={836} y={392} />
    </>
  ),
};

/** Sanal tur sahneleri: stil rehberi renkleriyle çizilmiş SVG görseller. */
export function RoomArt({ id, alt }: { id: string; alt: string }) {
  return (
    <svg viewBox="0 0 960 500" role="img" aria-label={alt} className="block h-auto w-full rounded-card" preserveAspectRatio="xMidYMid slice">
      <rect width="960" height="500" fill={c.wall} />
      <rect y="440" width="960" height="60" fill={c.floor} />
      {scenes[id]}
    </svg>
  );
}
