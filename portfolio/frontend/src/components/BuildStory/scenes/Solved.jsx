// 8. Problem solved: back at the Earth, the pin turns teal. Same pose I started in.
import Pop from "../kit/Pop";
import { PIN, HEAD } from "../kit/geo";

export default function Solved() {
  return (
    <g>
      <g transform={`translate(${PIN.x} ${PIN.y})`}>
        <circle r="9.5" className="burst n s-accent" strokeWidth="2" />
      </g>
      <g className="a-fade" style={{ "--d": "0.6s" }}>
        <path
          d={`M${HEAD.x - 16} ${HEAD.y - 26} Q${(HEAD.x + PIN.x) / 2 - 20} ${(HEAD.y + PIN.y) / 2 - 40} ${PIN.x + 10} ${PIN.y + 12}`}
          className="n s-accent" strokeWidth="1.5" strokeDasharray="2 7" strokeLinecap="round" opacity=".7"
        />
      </g>
      <Pop at={[PIN.x + 16, PIN.y]} d={0.35} kind="rise">
        <rect x={PIN.x + 16} y={PIN.y - 12} width="78" height="24" rx="12" className="f-bg s-accent" strokeWidth="1.4" />
        <text x={PIN.x + 55} y={PIN.y + 4} textAnchor="middle" fontSize="10" fontWeight="600" letterSpacing="1" className="f-accent">SOLVED</text>
      </Pop>
    </g>
  );
}
