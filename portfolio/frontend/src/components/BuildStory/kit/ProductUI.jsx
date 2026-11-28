// The product I design and ship. Drawn once, reused by the phone scene and the users' screens.
// Portrait box = 172 x 362 (a phone screen). Wide box = 160 x 100 (laptop / tablet).
export const SHAPES = [
  { t: "rect",   x: 13,  y: 35,  w: 70,  h: 10,  r: 5,  cls: "f-text" },
  { t: "circle", cx: 149, cy: 40, r: 9,              cls: "f-accent" },
  { t: "rect",   x: 13,  y: 63,  w: 146, h: 110, r: 14, cls: "f-accent soft" },
  { t: "rect",   x: 25,  y: 138, w: 64,  h: 22,  r: 11, cls: "f-accent" },
  { t: "rect",   x: 13,  y: 190, w: 146, h: 40,  r: 12, cls: "f-s s-line" },
  { t: "rect",   x: 13,  y: 238, w: 146, h: 40,  r: 12, cls: "f-s s-line" },
  { t: "rect",   x: 13,  y: 286, w: 146, h: 40,  r: 12, cls: "f-s s-line" },
  { t: "rect",   x: 13,  y: 334, w: 146, h: 26,  r: 13, cls: "f-bg s-line" },
];

export const center = (s) =>
  s.t === "circle" ? { x: s.cx, y: s.cy } : { x: s.x + s.w / 2, y: s.y + s.h / 2 };

export function PortraitUI() {
  return (
    <g>
      {SHAPES.map((s, i) =>
        s.t === "circle" ? (
          <circle key={i} cx={s.cx} cy={s.cy} r={s.r} className={s.cls} />
        ) : (
          <rect key={i} x={s.x} y={s.y} width={s.w} height={s.h} rx={s.r} className={s.cls} />
        )
      )}
      {/* hero card details */}
      <rect x="25" y="75" width="60" height="8" rx="4" className="f-text" />
      <rect x="25" y="92" width="100" height="5" rx="2.5" className="f-muted" opacity=".6" />
      <rect x="25" y="103" width="84" height="5" rx="2.5" className="f-muted" opacity=".6" />
      <rect x="37" y="146" width="42" height="5" rx="2.5" className="f-bg" />
      {/* list rows */}
      {[0, 48, 96].map((dy) => (
        <g key={dy}>
          <circle cx="33" cy={210 + dy} r="12" className="f-accent" opacity=".25" />
          <rect x="53" y={202 + dy} width="80" height="6" rx="3" className="f-text" />
          <rect x="53" y={214 + dy} width="56" height="5" rx="2.5" className="f-muted" opacity=".6" />
        </g>
      ))}
      {/* bottom nav */}
      <circle cx="56" cy="347" r="5" className="f-accent" />
      <circle cx="86" cy="347" r="5" className="f-muted" opacity=".5" />
      <circle cx="116" cy="347" r="5" className="f-muted" opacity=".5" />
    </g>
  );
}

export function WideUI() {
  return (
    <g>
      <rect x="8" y="8" width="50" height="6" rx="3" className="f-text" />
      <circle cx="148" cy="11" r="5" className="f-accent" />
      <rect x="8" y="22" width="70" height="70" rx="9" className="f-accent soft" />
      <rect x="16" y="30" width="38" height="6" rx="3" className="f-text" />
      <rect x="16" y="76" width="30" height="10" rx="5" className="f-accent" />
      {[22, 45, 68].map((y) => (
        <g key={y}>
          <rect x="86" y={y} width="66" height="20" rx="7" className="f-s s-line" />
          <circle cx="97" cy={y + 10} r="4.5" className="f-accent" opacity=".35" />
          <rect x="107" y={y + 7} width="36" height="5" rx="2.5" className="f-muted" opacity=".6" />
        </g>
      ))}
    </g>
  );
}
