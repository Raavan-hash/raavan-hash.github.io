/**
 * Line-art ornaments, each a different design, so no section repeats another's:
 *   lotus   layered petals rising from a water line (Visit)
 *   chakra  a ring of sixteen petals round two rings of dots and a still centre (Retreats, the ring's heart)
 * Drawn in currentColor, in a 200x200 box centred on 0,0.
 */
export function Ornament({ kind, className }: { kind: "lotus" | "chakra"; className?: string }) {
  const props = { className, viewBox: "-100 -100 200 200", fill: "none", stroke: "currentColor", "aria-hidden": true as const };

  if (kind === "lotus") {
    const petal = (rot: number, len: number, w: number) => (
      <path key={`${rot}-${len}`} d={`M0,0 C${w},${-len * 0.35} ${w * 0.8},${-len * 0.8} 0,${-len} C${-w * 0.8},${-len * 0.8} ${-w},${-len * 0.35} 0,0 Z`} transform={`rotate(${rot})`} />
    );
    return (
      <svg {...props} strokeWidth="1.3" strokeLinejoin="round">
        <circle r="96" strokeDasharray="1 5" />
        <g transform="translate(0 30)">
          {[-75, -50, -25, 0, 25, 50, 75].map((r) => petal(r, r === 0 ? 92 : 80 - Math.abs(r) * 0.35, 20))}
          {[-62, -31, 31, 62].map((r) => petal(r, 56, 16))}
          <path d="M-80,6 C-40,0 40,0 80,6" />
          <path d="M-60,16 C-30,12 30,12 60,16" />
        </g>
      </svg>
    );
  }

  return (
    <svg {...props} strokeWidth="1.1">
      <circle r="97" />
      {Array.from({ length: 16 }, (_, i) => (
        <path key={i} d="M0,-58 C10,-70 10,-86 0,-94 C-10,-86 -10,-70 0,-58 Z" transform={`rotate(${i * 22.5})`} />
      ))}
      <circle r="58" />
      {Array.from({ length: 24 }, (_, i) => (
        <circle key={`a${i}`} r="2.2" cy="-46" fill="currentColor" stroke="none" transform={`rotate(${i * 15})`} />
      ))}
      <circle r="34" strokeDasharray="2 4" />
      {Array.from({ length: 8 }, (_, i) => (
        <circle key={`b${i}`} r="2.8" cy="-22" fill="currentColor" stroke="none" transform={`rotate(${i * 45 + 22.5})`} />
      ))}
      <circle r="7" fill="currentColor" stroke="none" />
    </svg>
  );
}
