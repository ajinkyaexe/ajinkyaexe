// 6. I build it: editor opens, stack logos snap in, code types, compile error, fix, build passes.
import Pop from "../kit/Pop";
import Screen from "../kit/Screen";
import { SCREEN as S } from "../kit/geo";
import { LOGOS } from "../kit/logos";

const CHIPS = [
  { key: "react",      x: 626, sx: -80, sy: -95,  d: 0.5,  cls: "f-text" },
  { key: "javascript", x: 654, sx: -40, sy: -105, d: 0.65, cls: "f-text" },
  { key: "fastapi",    x: 710, sx: 40,  sy: -105, d: 0.8,  cls: "f-accent" },
  { key: "python",     x: 738, sx: 80,  sy: -95,  d: 0.95, cls: "f-accent" },
  { key: "postgresql", x: 766, sx: 115, sy: -85,  d: 1.1,  cls: "f-accent" },
];
const CHIP_Y = 138;

// [fill class, width]; "slot" is the token that fails to compile and then gets fixed
const LINES = [
  [["f-accent", 28], ["f-text", 54], ["f-muted", 34]],
  [["f-muted", 22], ["f-text", 70]],
  [["f-accent", 40], ["f-warn", 30], ["f-text", 44]],
  [["f-text", 36], ["slot", 48], ["f-muted", 28]],
  [["f-accent", 30], ["f-text", 60]],
];
const CODE_X = 626;
const LINE_Y = (i) => 184 + i * 17;
const STATUS = "M540 290 H835 V296 A14 14 0 0 1 821 310 H554 A14 14 0 0 1 540 296 Z";
const slotX = CODE_X + 36 + 6;
const squiggle = `M${slotX} 240 ` + Array.from({ length: 8 }, (_, k) => (k === 0 ? "q3 -3 6 0" : "t6 0")).join(" ");

export default function Develop() {
  return (
    <g>
      <Screen title="EDITOR" />

      {/* explorer */}
      <path d={`M${S.x + 56} ${S.y + 26} V${S.y + 220}`} className="n s-line" strokeWidth="1" />
      <rect x={S.x + 5} y="122" width="47" height="14" rx="4" className="f-accent" opacity=".14" />
      {[28, 34, 22, 30].map((w, i) => (
        <Pop key={i} at={[S.x + 10, 129 + i * 18]} d={0.4 + i * 0.1} kind="rise">
          <rect x={S.x + 10} y={125 + i * 18} width="7" height="9" rx="1.5" className="f-muted" opacity=".6" />
          <rect x={S.x + 22} y={127 + i * 18} width={w} height="5" rx="2.5" className="f-muted" opacity=".5" />
        </Pop>
      ))}

      {/* tab */}
      <text x={CODE_X - 14} y="111" fontSize="8.5" fontWeight="600" className="f-text">app</text>
      <rect x={CODE_X - 16} y="115" width="26" height="1.6" rx=".8" className="f-accent" />

      {/* stack logos fly in and snap */}
      {CHIPS.map((c) => (
        <g key={c.key} transform={`translate(${c.x} ${CHIP_Y})`}>
          <g className="snap" style={{ "--sx": c.sx, "--sy": c.sy, "--d": `${c.d}s` }}>
            <circle r="12" className="f-s2 s-line" strokeWidth="1.2" />
            <path d={LOGOS[c.key]} transform="translate(-7 -7) scale(0.583)" className={c.cls} />
          </g>
        </g>
      ))}
      <g className="a-fade" style={{ "--d": "1.3s" }}>
        <text x="640" y="162" textAnchor="middle" fontSize="6.5" letterSpacing="1.3" className="f-muted">FRONTEND</text>
        <text x="738" y="162" textAnchor="middle" fontSize="6.5" letterSpacing="1.3" className="f-muted">BACKEND</text>
      </g>

      {/* code lines type in (scaleX from the left) */}
      {LINES.map((tokens, i) => {
        let x = CODE_X;
        return (
          <g key={i}>
            <text x={CODE_X - 14} y={LINE_Y(i) + 3} fontSize="7" textAnchor="middle" className="f-muted" opacity=".5">{i + 1}</text>
            {tokens.map(([cls, w], k) => {
              const tx = x;
              x += w + 6;
              const d = 1.5 + i * 0.32 + k * 0.1;
              return (
                <g key={k} transform={`translate(${tx} ${LINE_Y(i) - 3})`}>
                  <g className="a-type" style={{ "--d": `${d}s` }}>
                    <rect width={w} height="7" rx="3.5" className={cls === "slot" ? "f-muted" : cls} opacity={cls === "slot" ? 0.7 : 1} />
                  </g>
                </g>
              );
            })}
          </g>
        );
      })}
      <rect x="728" y={LINE_Y(4) - 6} width="2" height="10" className="f-accent caret" />

      {/* the fix: the failing token becomes a good one */}
      <g transform={`translate(${slotX} ${LINE_Y(3) - 3})`}>
        <g className="a-fade" style={{ "--d": "4s" }}><rect width="48" height="7" rx="3.5" className="f-accent" /></g>
      </g>

      {/* compile error window: shows 3.0s → 4.3s */}
      <g className="a-win" style={{ "--d": "3s", "--len": "1.3s" }}>
        <g transform={`translate(${slotX} ${LINE_Y(3) - 3})`}><rect width="48" height="7" rx="3.5" className="f-err" /></g>
        <path d={squiggle} className="n s-err" strokeWidth="1.4" strokeLinecap="round" />
        <rect x="604" y="262" width="224" height="22" rx="7" className="f-err" fillOpacity=".12" />
        <rect x="604" y="262" width="224" height="22" rx="7" className="n s-err" strokeWidth="1" />
        <text x="614" y="276.5" fontSize="8.5" fontWeight="600" className="f-err">× compile error · line 4</text>
        <path d={STATUS} className="f-err" />
        <text x="556" y="303" fontSize="8" fontWeight="700" letterSpacing="1.4" className="f-bg">1 ERROR</text>
      </g>

      {/* status bar: ready → (error) → passed */}
      <g className="a-win" style={{ "--d": "0s", "--len": "3.1s" }}>
        <path d={STATUS} className="f-s2" />
        <text x="556" y="303" fontSize="8" fontWeight="700" letterSpacing="1.4" className="f-muted">WRITING CODE</text>
      </g>
      <g className="a-fade" style={{ "--d": "4.1s" }}>
        <path d={STATUS} className="f-accent" />
        <text x="556" y="303" fontSize="8" fontWeight="700" letterSpacing="1.4" className="f-bg">BUILD PASSED</text>
      </g>
    </g>
  );
}
