// 3. I take it on: the problem card is dragged from the pin to my screen.
import ProblemCard from "../kit/ProblemCard";
import Cursor from "../kit/Cursor";
import { PIN, SLOT } from "../kit/geo";

export default function Handoff() {
  // drawn at its END position; the animation starts from the pin
  return (
    <g transform={`translate(${SLOT.x} ${SLOT.y})`}>
      <g className="fly" style={{ "--sx": PIN.x - SLOT.x, "--sy": PIN.y - SLOT.y }}>
        <ProblemCard x={0} y={0} />
        <g className="cursor" transform="translate(20 -32)">
          <Cursor />
        </g>
      </g>
    </g>
  );
}
