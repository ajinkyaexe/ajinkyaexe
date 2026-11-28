// Large drawing hand. Origin (0,0) = the pen tip, so a path of tip positions moves it.
export default function PenHand() {
  return (
    <g>
      <path d="M-40 66 L-98 156 L-70 174 L-22 80 Z" className="f-accent" />
      <path d="M-40 66 L-22 80" className="n s-bg" strokeWidth="2.4" />
      <path d="M-5 9 L-33 56" className="n s-text" strokeWidth="6" strokeLinecap="round" />
      <path d="M0 0 L-5 9" className="n s-accent" strokeWidth="4.6" strokeLinecap="round" />
      <ellipse cx="-33" cy="60" rx="16" ry="11" transform="rotate(-58 -33 60)" className="f-shade s-bg" strokeWidth="1.6" />
      <ellipse cx="-22" cy="49" rx="5" ry="8.5" transform="rotate(-30 -22 49)" className="f-shade s-bg" strokeWidth="1.4" />
    </g>
  );
}
