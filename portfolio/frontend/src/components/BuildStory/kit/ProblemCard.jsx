// The amber "problem" card (64 x 80), centred on x,y.
export default function ProblemCard({ x, y }) {
  return (
    <g transform={`translate(${x - 32} ${y - 40})`}>
      <rect width="64" height="80" rx="8" className="f-s s-warn" strokeWidth="1.5" />
      <path d="M0 8 A8 8 0 0 1 8 0 H56 A8 8 0 0 1 64 8 V16 H0 Z" className="f-warn" />
      <text x="32" y="12.5" textAnchor="middle" fontSize="11" fontWeight="700" className="f-bg">!</text>
      <rect x="10" y="26" width="44" height="4" rx="2" className="f-muted" opacity=".55" />
      <rect x="10" y="36" width="34" height="4" rx="2" className="f-muted" opacity=".55" />
      <rect x="10" y="46" width="40" height="4" rx="2" className="f-muted" opacity=".55" />
      <rect x="10" y="56" width="24" height="4" rx="2" className="f-muted" opacity=".55" />
    </g>
  );
}
