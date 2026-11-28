// Articulated map symbols: feet, knees and arms move through a walk cycle.
// They represent the caravan's location; their size is deliberately not geographic scale.
function leg(
  hx: number,
  hy: number,
  phase: number,
  length: number,
  stride: number,
) {
  const fx = hx + Math.sin(phase) * stride,
    fy =
      hy +
      length * 1.86 -
      (stride ? Math.max(0, Math.cos(phase)) * length * 0.3 : 0);
  const dx = fx - hx,
    dy = fy - hy,
    d = Math.min(length * 1.999, Math.hypot(dx, dy));
  const bend = Math.sqrt(Math.max(0, length * length - (d * d) / 4));
  const kx = (hx + fx) / 2 + (dy / (d || 1)) * bend,
    ky = (hy + fy) / 2 - (dx / (d || 1)) * bend;
  return { path: `M${hx} ${hy}L${kx} ${ky}L${fx} ${fy}`, x: fx, y: fy };
}
function Hiker({ phase, walking }: { phase: number; walking: boolean }) {
  const a = leg(-2, 31, phase, 14, walking ? 9 : 0),
    b = leg(3, 31, phase + Math.PI, 14, walking ? 9 : 0);
  return (
    <g strokeLinecap="round" strokeLinejoin="round">
      <ellipse cx="0" cy="59" rx="14" ry="3" fill="#1a160e" opacity=".2" />
      {[b, a].map((l, i) => (
        <g key={i}>
          <path d={l.path} fill="none" stroke="#332a23" strokeWidth="7" />
          <path
            d={l.path}
            fill="none"
            stroke={i ? "#e2c899" : "#aa8b62"}
            strokeWidth="4"
          />
          <path d={`M${l.x - 2} ${l.y}h7`} stroke="#2a241e" strokeWidth="5" />
        </g>
      ))}
      <path
        d="M-9 10q-9-1-10 8v15l12 1 5-22"
        fill="#7e4a29"
        stroke="#35271d"
        strokeWidth="1.5"
      />
      <path
        d="M-5 10 6 9l7 24-18 3z"
        fill="#254d62"
        stroke="#162f3d"
        strokeWidth="1.5"
      />
      <path
        d={`M3 14  ${3 - Math.sin(phase) * 6} 25 ${8 - Math.sin(phase) * 9} 34`}
        fill="none"
        stroke="#d5b28a"
        strokeWidth="4"
      />
      <circle
        cx="0"
        cy="0"
        r="8"
        fill="#c99d6a"
        stroke="#483322"
        strokeWidth="1"
      />
      <path
        d="M-8 1q-4-13 8-12 10 0 9 8L-5 0l6 9-9 5"
        fill="#173e58"
        stroke="#a8c1c3"
        strokeWidth="1"
      />
      <path d="m-6-5 13-2M-7-2l13-2" stroke="#9bb0b4" strokeWidth=".8" />
      <path d="M-12 15v15" stroke="#b68c52" strokeWidth="1" />
    </g>
  );
}
function Camel({ phase, walking }: { phase: number; walking: boolean }) {
  const legs = [
    leg(-19, 21, phase + Math.PI, 16, walking ? 9 : 0),
    leg(15, 21, phase + 0.7, 16, walking ? 9 : 0),
    leg(-15, 22, phase, 16, walking ? 9 : 0),
    leg(20, 21, phase + Math.PI + 0.7, 16, walking ? 9 : 0),
  ];
  return (
    <g strokeLinecap="round" strokeLinejoin="round">
      <ellipse cx="2" cy="53" rx="33" ry="3" fill="#23190f" opacity=".2" />
      {legs.slice(0, 2).map((l, i) => (
        <path key={i} d={l.path} fill="none" stroke="#81542f" strokeWidth="4" />
      ))}
      <path
        d="M-27 16q-5-15 8-20l10-14q5-6 12 1L13-4l9 5q9 4 14-14l3-5 7 1-2 12q-3 19-20 23H-14q-12 0-13-3"
        fill="#c49b61"
        stroke="#704921"
        strokeWidth="1.3"
      />
      <ellipse
        cx="45"
        cy="-17"
        rx="9"
        ry="5"
        fill="#d7b47c"
        stroke="#704921"
        strokeWidth="1.2"
      />
      <circle cx="46" cy="-19" r=".9" fill="#34271c" />
      <path
        d="m40-20-2-5m-63 36q-8 3-8 14"
        fill="none"
        stroke="#704921"
        strokeWidth="1.4"
      />
      <path
        d="M-15-8h24v18h-24z"
        fill="#934b32"
        stroke="#dec18e"
        strokeWidth="1.4"
      />
      <path
        d="M-11-3H5M-12 2H6M-15 9l4 4 3-4 4 4 4-4 4 4 5-4"
        stroke="#dfbb79"
        fill="none"
        strokeWidth="1"
      />
      <path
        d="M-12-10h18v-6h-18z"
        fill="#756040"
        stroke="#3c3021"
        strokeWidth="1"
      />
      {legs.slice(2).map((l, i) => (
        <g key={i}>
          <path d={l.path} fill="none" stroke="#c49b61" strokeWidth="4" />
          <path d={`M${l.x - 2} ${l.y}h5`} stroke="#644829" strokeWidth="2.5" />
        </g>
      ))}
    </g>
  );
}
export default function TrekTravellers({
  x,
  y,
  phase,
  moving,
  facing = 1,
}: {
  x: number;
  y: number;
  phase: number;
  moving: boolean;
  facing?: number;
}) {
  const p = moving ? phase : 0;
  return (
    <g
      data-walk-phase={p.toFixed(3)}
      data-traveller-position={`${x.toFixed(2)},${y.toFixed(2)}`}
      transform={`translate(${x} ${y})`}
    >
      <circle r="7" fill="#fff9ea" stroke="#b4792b" strokeWidth="2" />
      <g transform={`translate(0 -48) scale(${facing * 0.7} .7)`}>
        <path
          d={`M-90 0Q-76 18-61 4M-14-5Q-9 19 ${8 - Math.sin(p) * 9} 34`}
          fill="none"
          stroke="#614326"
          strokeWidth="1.5"
        />
        <g transform="translate(-133 14) scale(.84)">
          <Camel phase={p + 1.1} walking={moving} />
        </g>
        <g transform="translate(-63 10) scale(.9)">
          <Camel phase={p + 0.4} walking={moving} />
        </g>
        <g transform={`translate(0 ${moving ? Math.cos(p * 2) * 0.5 : 0})`}>
          <Hiker phase={p} walking={moving} />
        </g>
      </g>
    </g>
  );
}
