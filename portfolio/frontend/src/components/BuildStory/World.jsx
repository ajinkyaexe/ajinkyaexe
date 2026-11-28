// Everything that persists across scenes: Earth + pin, the engineer, the desk.
import Earth from "./kit/Earth";
import Pin from "./kit/Pin";
import Engineer from "./kit/Engineer";
import Laptop from "./kit/Laptop";
import { EARTH, PIN, BUST, SCREEN } from "./kit/geo";

export default function World({ pose, pin, loop }) {
  return (
    <g>
      <Earth {...EARTH} />
      {/* key: pops again on every new loop, and once more when it turns solved */}
      <g key={`${loop}-${pin === "solved" ? "s" : "p"}`}>
        <Pin x={PIN.x} y={PIN.y} state={pin} />
      </g>
      <g transform={`translate(${BUST.x} ${BUST.y}) scale(${BUST.s})`}>
        <Engineer pose={pose} />
      </g>
      <Laptop />
      {/* ghost outline: where my screen will open */}
      <rect x={SCREEN.x} y={SCREEN.y} width={SCREEN.w} height={SCREEN.h} rx="14" className="n s-line" strokeWidth="1.5" strokeDasharray="4 7" opacity=".7" />
    </g>
  );
}
