// 7. I test and ship: tests go green, deploy bar fills, URL appears, 2-3 people use it.
import Pop from "../kit/Pop";
import Screen from "../kit/Screen";
import { SCREEN as S } from "../kit/geo";
import { PortraitUI, WideUI } from "../kit/ProductUI";
import { PRODUCT_URL } from "../script";

const TESTS = ["Unit tests", "API tests", "UI checks"];
const X0 = S.x + 20;
const GROUND = 402;

function Person({ cx, hair, body, d, children }) {
  return (
    <Pop at={[cx, GROUND - 20]} d={d}>
      <g transform={`translate(${cx} 372)`}>
        <path d="M-22 30 Q-22 12 0 11 Q22 12 22 30 Z" className={body} />
        <circle r="10" className="f-shade" />
        {hair === "cap" && <path d="M-10 -1 A10 10 0 0 1 10 -1 Q0 -6 -10 -1 Z" className="f-muted" />}
        {hair === "long" && <path d="M-11 4 V-2 A11 11 0 0 1 11 -2 V4 Q8 -3 0 -4 Q-8 -3 -11 4 Z" className="f-dim" />}
        {hair === "bun" && (<><path d="M-10 -1 A10 10 0 0 1 10 -1 Q0 -6 -10 -1 Z" className="f-muted" /><circle cy="-11" r="4.2" className="f-muted" /></>)}
      </g>
      <path d={`M${cx} 311 V360`} className="n s-accent" strokeWidth="1.4" strokeDasharray="2 5" strokeLinecap="round" />
      {children}
    </Pop>
  );
}

export default function Ship() {
  return (
    <g>
      <Screen title="TEST & DEPLOY" animate={false} />

      {/* tests */}
      <text x={X0} y="116" fontSize="9" letterSpacing="1.6" className="f-muted">TESTS</text>
      {TESTS.map((t, i) => {
        const y = 126 + i * 28;
        const d = 0.4 + i * 0.5;
        return (
          <Pop key={t} at={[X0, y]} d={d} kind="rise">
            <rect x={X0} y={y} width="17" height="17" rx="5" className="f-bg s-muted" strokeWidth="1.4" />
            <rect x={X0} y={y} width="17" height="17" rx="5" className="f-accent a-fade" opacity=".22" style={{ "--d": `${d + 0.3}s` }} />
            <path d={`M${X0 + 4} ${y + 8.8} L${X0 + 7.6} ${y + 12.4} L${X0 + 13} ${y + 4.6}`} pathLength="1" className="a-draw n s-accent" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" style={{ "--d": `${d + 0.3}s` }} />
            <text x={X0 + 28} y={y + 13} fontSize="12.5" fontWeight="600" className="f-text">{t}</text>
            <text x={S.x + S.w - 20} y={y + 12.5} textAnchor="end" fontSize="9" fontWeight="700" letterSpacing="1" className="f-accent a-fade" style={{ "--d": `${d + 0.4}s` }}>PASS</text>
          </Pop>
        );
      })}
      <path d={`M${X0} 214 H${S.x + S.w - 20}`} className="n s-line" strokeWidth="1" />

      {/* deploy */}
      <text x={X0} y="234" fontSize="9" letterSpacing="1.6" className="f-muted">DEPLOY</text>
      <rect x={X0} y="242" width="255" height="10" rx="5" className="f-s2 s-line" strokeWidth="1" />
      <g transform={`translate(${X0} 242)`}>
        <g className="a-grow" style={{ "--d": "2s" }}><rect width="255" height="10" rx="5" className="f-accent" /></g>
      </g>

      {/* live URL */}
      <Pop at={[X0 + 127, 276]} d={3.1}>
        <rect x={X0} y="262" width="255" height="28" rx="14" className="f-s2 s-accent" strokeWidth="1.4" />
        <circle cx={X0 + 15} cy="276" r="4" className="f-accent" />
        <text x={X0 + 28} y="280" fontSize="12" fontWeight="600" className="f-text">{PRODUCT_URL}</text>
        <text x={X0 + 241} y="279.5" textAnchor="end" fontSize="8.5" fontWeight="700" letterSpacing="1.2" className="f-accent">LIVE</text>
      </Pop>

      {/* 2–3 people using it */}
      <rect x="872" y={GROUND} width="338" height="1.5" rx=".75" className="f-s2 s-line" />
      <Person cx={940} hair="cap" body="f-wire" d={3.4}>
        <rect x="885" y="236" width="110" height="72" rx="7" className="f-bg s-line" strokeWidth="1.4" />
        <g transform="translate(888 244) scale(0.65)"><WideUI /></g>
      </Person>
      <Person cx={1050} hair="long" body="f-dim" d={3.8}>
        <rect x="1030" y="226" width="40" height="84" rx="8" className="f-bg s-line" strokeWidth="1.4" />
        <g transform="translate(1033.2 230) scale(0.19)"><PortraitUI /></g>
      </Person>
      <Person cx={1160} hair="bun" body="f-wire" d={4.2}>
        <rect x="1118" y="250" width="84" height="60" rx="7" className="f-bg s-line" strokeWidth="1.4" />
        <g transform="translate(1121 254) scale(0.5)"><WideUI /></g>
      </Person>

      <Pop at={[1050, 190]} d={4.5}>
        <rect x="990" y="178" width="120" height="24" rx="12" className="f-bg s-accent" strokeWidth="1.4" />
        <circle cx="1006" cy="190" r="3.6" className="f-accent" />
        <text x="1060" y="194" textAnchor="middle" fontSize="10" fontWeight="700" letterSpacing="1.2" className="f-accent">3 ONLINE</text>
      </Pop>
    </g>
  );
}
