// Phone frame centred on x,y. Children use phone-local coordinates
// (screen area = x 9..181, y 9..371 for the default 190 x 380).
export default function Phone({ x, y, w = 190, h = 380, children }) {
  return (
    <g transform={`translate(${x - w / 2} ${y - h / 2})`}>
      <rect width={w} height={h} rx="30" className="f-bg s-line" strokeWidth="3" />
      <rect x="9" y="9" width={w - 18} height={h - 18} rx="22" className="f-s2" />
      <rect x={w / 2 - 24} y="16" width="48" height="10" rx="5" className="f-bg" />
      {children}
    </g>
  );
}
