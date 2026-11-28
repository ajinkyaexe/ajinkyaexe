// Back of the laptop lid + desk + mug. The lid hides the engineer's torso.
import { LID } from "./geo";

export default function Laptop() {
  return (
    <g>
      <rect x="300" y="440" width="270" height="10" rx="5" className="f-bg s-line" strokeWidth="1.5" />
      <rect x={LID.x} y={LID.y} width={LID.w} height={LID.h} rx="8" className="f-bg s-line" strokeWidth="2" />
      <rect x={LID.x - 12} y="436" width={LID.w + 24} height="7" rx="3.5" className="f-s2 s-line" strokeWidth="1.5" />
      <circle cx={LID.x + LID.w / 2} cy={LID.y + LID.h / 2} r="8" className="f-accent" opacity=".9" />
      <circle cx={LID.x + LID.w / 2} cy={LID.y + LID.h / 2} r="3.5" className="f-bg" />
      {/* mug */}
      <g transform="translate(542 418)">
        <path d="M18 5 Q26 5 26 11 Q26 17 18 17" className="n s-muted" strokeWidth="2" />
        <rect width="18" height="22" rx="3" className="f-s2 s-muted" strokeWidth="1.6" />
        <path d="M5 -4 Q2 -8 5 -12" className="steam n s-muted" strokeWidth="1.4" strokeLinecap="round" opacity=".35" />
        <path d="M11 -4 Q8 -8 11 -12" className="steam n s-muted" strokeWidth="1.4" strokeLinecap="round" opacity=".35" style={{ animationDelay: "-1.2s" }} />
      </g>
    </g>
  );
}
