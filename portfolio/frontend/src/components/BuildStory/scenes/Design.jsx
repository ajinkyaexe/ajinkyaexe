// 5. I handcraft the design: phone screen, pen hand sketches boxes, sketch resolves into UI.
import Pop from "../kit/Pop";
import Phone from "../kit/Phone";
import Engineer from "../kit/Engineer";
import PenHand from "../kit/PenHand";
import { PHONE } from "../kit/geo";
import { SHAPES, PortraitUI, center } from "../kit/ProductUI";

const OX = PHONE.x - 95 + 9;   // phone screen origin in world coords
const OY = PHONE.y - 190 + 9;
const REST = { x: 1172, y: 408 };
const HOP = 0.29;              // seconds per stroke

export default function Design() {
  const pts = [REST, ...SHAPES.map((s) => { const c = center(s); return { x: OX + c.x, y: OY + c.y }; }), REST];
  const n = pts.length - 1;
  const frames = pts
    .map((p, k) => `${((k / n) * 100).toFixed(1)}% { transform: translate(${(p.x - REST.x).toFixed(1)}px, ${(p.y - REST.y).toFixed(1)}px); }`)
    .join(" ");

  return (
    <g>
      <style>{`@keyframes penpath { ${frames} }`}</style>

      <Pop at={[PHONE.x, PHONE.y]} d={0.1}>
        <Phone x={PHONE.x} y={PHONE.y}>
          <g transform="translate(9 9)">
            <g className="a-fade" style={{ "--d": "2.7s" }}><PortraitUI /></g>
            <g className="sketch">
              {SHAPES.map((s, i) => {
                const st = { "--d": `${0.4 + i * HOP}s` };
                return s.t === "circle" ? (
                  <circle key={i} cx={s.cx} cy={s.cy} r={s.r} pathLength="1" className="a-draw n s-accent" strokeWidth="1.6" style={st} />
                ) : (
                  <rect key={i} x={s.x} y={s.y} width={s.w} height={s.h} rx={s.r} pathLength="1" className="a-draw n s-accent" strokeWidth="1.6" style={st} />
                );
              })}
            </g>
          </g>
        </Phone>
      </Pop>

      {/* what stage the draft is at */}
      <g className="a-win" style={{ "--d": "0.3s", "--len": "2.9s" }}>
        <text x={PHONE.x} y="42" textAnchor="middle" fontSize="10" fontWeight="600" letterSpacing="2.4" className="f-muted">WIREFRAME</text>
      </g>
      <g className="a-fade" style={{ "--d": "2.8s" }}>
        <text x={PHONE.x} y="42" textAnchor="middle" fontSize="10" fontWeight="600" letterSpacing="2.4" className="f-accent">FINAL UI</text>
      </g>

      {/* me, small, in the corner (same character, same pose set) */}
      <g>
        <g transform="translate(945 338) scale(1.1)"><Engineer pose="sketch" /></g>
        <rect x="936" y="395" width="88" height="21" rx="5" className="f-bg s-line" strokeWidth="1.5" />
        <circle cx="980" cy="405.5" r="3.6" className="f-accent" />
        <rect x="928" y="416" width="104" height="7" rx="3.5" className="f-bg s-line" strokeWidth="1.5" />
      </g>

      {/* the big drawing hand: its base position is where it rests at the end */}
      <g transform={`translate(${REST.x} ${REST.y})`}>
        <g className="pen" style={{ animationDuration: `${(n * HOP).toFixed(2)}s` }}>
          <g transform="scale(1.5)"><PenHand /></g>
        </g>
      </g>
    </g>
  );
}
