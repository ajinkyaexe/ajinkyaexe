// 1. I spot a problem: sight line from the engineer to the pin + a label.
import Pop from "../kit/Pop";
import { PIN, HEAD } from "../kit/geo";

export default function Spot() {
  return (
    <g>
      <g className="a-fade" style={{ "--d": "0.9s" }}>
        <path
          d={`M${HEAD.x - 16} ${HEAD.y - 26} Q${(HEAD.x + PIN.x) / 2 - 20} ${(HEAD.y + PIN.y) / 2 - 40} ${PIN.x + 10} ${PIN.y + 12}`}
          className="n s-muted" strokeWidth="1.5" strokeDasharray="2 7" strokeLinecap="round"
        />
      </g>
      <Pop at={[PIN.x + 16, PIN.y]} d={0.5} kind="rise">
        <rect x={PIN.x + 16} y={PIN.y - 12} width="80" height="24" rx="12" className="f-bg s-warn" strokeWidth="1.4" />
        <text x={PIN.x + 56} y={PIN.y + 4} textAnchor="middle" fontSize="10" fontWeight="600" letterSpacing="1" className="f-warn">PROBLEM</text>
      </Pop>
    </g>
  );
}
