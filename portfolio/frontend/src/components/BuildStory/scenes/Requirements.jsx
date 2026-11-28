// 4. I gather requirements: window opens around the card, checklist ticks in.
import Pop from "../kit/Pop";
import Screen from "../kit/Screen";
import ProblemCard from "../kit/ProblemCard";
import { SCREEN as S, SLOT } from "../kit/geo";

const ROWS = [
  { label: "Who will use it", bar: 112 },
  { label: "What it must do", bar: 88 },
  { label: "Limits & constraints", bar: 124 },
];

export default function Requirements() {
  const x0 = S.x + 100;
  const y0 = S.y + 42;
  return (
    <g>
      <Screen title="REQUIREMENTS" />
      {/* same card, same spot as the end of the hand-off: no jump */}
      <ProblemCard x={SLOT.x} y={SLOT.y} />

      {ROWS.map((r, i) => {
        const y = y0 + i * 44;
        const d = 0.5 + i * 0.6;
        return (
          <Pop key={r.label} at={[x0, y]} d={d} kind="rise">
            <rect x={x0} y={y} width="14" height="14" rx="4" className="f-bg s-muted" strokeWidth="1.4" />
            <rect x={x0} y={y} width="14" height="14" rx="4" className="f-accent a-fade" opacity=".2" style={{ "--d": `${d + 0.4}s` }} />
            <path d={`M${x0 + 3.5} ${y + 7.4} L${x0 + 6.6} ${y + 10.4} L${x0 + 11} ${y + 3.8}`} pathLength="1" className="a-draw n s-accent" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ "--d": `${d + 0.4}s` }} />
            <text x={x0 + 24} y={y + 11} fontSize="11" fontWeight="600" className="f-text">{r.label}</text>
            <rect x={x0 + 24} y={y + 20} width={r.bar} height="4" rx="2" className="f-muted" opacity=".4" />
          </Pop>
        );
      })}

      <Pop at={[x0 + 52, S.y + 190]} d={2.4}>
        <rect x={x0} y={S.y + 178} width="104" height="24" rx="12" className="f-accent" />
        <text x={x0 + 52} y={S.y + 194} textAnchor="middle" fontSize="9.5" fontWeight="700" letterSpacing=".6" className="f-bg">SCOPE DEFINED</text>
      </Pop>
    </g>
  );
}
