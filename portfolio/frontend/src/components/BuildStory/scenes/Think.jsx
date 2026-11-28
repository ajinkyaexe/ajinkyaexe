// 2. I weigh the ways: thought bubble with three approaches, one gets picked.
import Pop from "../kit/Pop";

const CARDS = [
  { x: 242, label: "WAY A", dim: true },
  { x: 318, label: "WAY B", dim: false }, // the chosen one
  { x: 394, label: "WAY C", dim: true },
];
const TOP = 94;

function Icon({ i, cx, cy }) {
  if (i === 0)
    return (
      <g className="n s-muted" strokeWidth="1.6">
        <rect x={cx - 16} y={cy - 14} width="32" height="28" rx="4" />
        <path d={`M${cx - 9} ${cy - 5} H${cx + 9} M${cx - 9} ${cy + 3} H${cx + 3}`} strokeLinecap="round" />
      </g>
    );
  if (i === 1)
    return (
      <g className="n s-muted" strokeWidth="1.6">
        <rect x={cx - 23} y={cy - 9} width="17" height="18" rx="3" />
        <rect x={cx + 6} y={cy - 9} width="17" height="18" rx="3" />
        <path d={`M${cx - 4} ${cy} H${cx + 4} M${cx + 1} ${cy - 3} L${cx + 4} ${cy} L${cx + 1} ${cy + 3}`} strokeLinecap="round" strokeLinejoin="round" />
      </g>
    );
  return (
    <g className="n s-muted" strokeWidth="1.6">
      <path d={`M${cx} ${cy - 10} L${cx - 14} ${cy + 10} H${cx + 14} Z`} strokeLinejoin="round" />
      {[[cx, cy - 10], [cx - 14, cy + 10], [cx + 14, cy + 10]].map(([px, py], k) => (
        <circle key={k} cx={px} cy={py} r="4.2" className="f-s s-muted" />
      ))}
    </g>
  );
}

export default function Think() {
  return (
    <g>
      <Pop at={[410, 230]} d={0.2}>
        <circle cx="405" cy="212" r="6.5" className="f-bg s-line" strokeWidth="1.5" />
        <circle cx="413" cy="230" r="4.6" className="f-bg s-line" strokeWidth="1.5" />
        <circle cx="421" cy="244" r="3.2" className="f-bg s-line" strokeWidth="1.5" />
        <rect x="232" y="62" width="236" height="138" rx="24" className="f-bg s-line" strokeWidth="1.5" />
        <text x="350" y="82" textAnchor="middle" fontSize="8.5" letterSpacing="1.6" className="f-muted">WAYS TO BUILD IT</text>
      </Pop>

      {CARDS.map((c, i) => (
        <Pop key={c.label} at={[c.x + 32, TOP + 40]} d={0.55 + i * 0.2}>
          <g className={c.dim ? "a-dim" : undefined} style={c.dim ? { "--d": "2.3s" } : undefined} opacity={c.dim ? 0.4 : 1}>
            <rect x={c.x} y={TOP} width="64" height="80" rx="9" className="f-s s-line" strokeWidth="1.4" />
            <Icon i={i} cx={c.x + 32} cy={TOP + 32} />
            <text x={c.x + 32} y={TOP + 68} textAnchor="middle" fontSize="8" letterSpacing="1.2" className="f-muted">{c.label}</text>
          </g>
        </Pop>
      ))}

      {/* selector hops A → C → B, then stays on B as the pick */}
      <g className="sel" style={{ "--d": "0.9s" }}>
        <rect x="318" y={TOP} width="64" height="80" rx="9" className="n s-accent" strokeWidth="2.2" />
      </g>
      <Pop at={[382, TOP]} d={2.5}>
        <circle cx="382" cy={TOP} r="9" className="f-accent" />
        <path d={`M377.8 ${TOP + 0.4} L380.7 ${TOP + 3.3} L386.4 ${TOP - 3}`} className="n s-bg" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
      </Pop>
    </g>
  );
}
