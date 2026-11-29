// The engineer: drawn in a 64 x 64 box (same shapes as the favicon).
// Only the head angle, glint, and hand change between poses; the face is never redrawn.
const POSES = {
  lookup: { rot: -6, look: -1 },
  think:  { rot: 7,  look: 1, hand: "chin" },
  idle:   { rot: 0,  look: 0 },
  type:   { rot: 3,  look: 0, bob: true },
  sketch: { rot: 11, look: 0 },
  ship:   { rot: -3, look: 0, hand: "fist" },
};

export default function Engineer({ pose = "idle" }) {
  const p = POSES[pose] ?? POSES.idle;
  return (
    <g className="engineer">
      {/* blazer, shirt, tie, lapels */}
      <path d="M3 63 L8 52 L22 46 L42 46 L56 52 L61 63 Z" className="f-accent" />
      <path d="M26 46 L32 58 L38 46 Z" className="f-s" />
      <path d="M30.7 47.5 H33.3 L34 54 L32 58.5 L30 54 Z" className="f-text" />
      <path d="M26 46 L32 61 L22 63 L16 51 Z" className="f-lapel" />
      <path d="M38 46 L32 61 L42 63 L48 51 Z" className="f-lapel" />

      <g className={p.bob ? "bob" : undefined}>
        <path d="M27.5 36 H36.5 L37 46 H27 Z" className="f-neck" />
        <g transform="translate(32 41)">
          <g className="head" style={{ transform: `rotate(${p.rot}deg)` }}>
            <g transform="translate(-32 -41)">
              <path d="M20.5 18 H43.5 V29 L37 39 L32 40.5 L27 39 L20.5 29 Z" className="f-s" />
              <path d="M43.5 29 L37 39 L32 40.5 L35 33 Z" className="f-shade" />
              <path d="M19 25 L19 15 L25 9 L38 7.5 L46 13 L45 25 L43 20 L34 17 L26 19.5 L21 25 Z" className="f-text" />
              {/* glasses */}
              <path d="M21.5 23.5 H31 L30 30.5 H23.5 Z" className="f-text" />
              <path d="M33 23.5 H42.5 L40.5 30.5 H34 Z" className="f-text" />
              <path d="M30.6 25 H33.4" className="n s-text" strokeWidth="1.8" />
              <g className="glint" style={{ transform: `translate(${p.look * 1.2}px, 0px)` }}>
                <path d="M24 25.2 L27.5 25.2 L26 28.8 L24.2 28.8 Z" className="f-glint" opacity=".9" />
                <path d="M35.5 25.2 L39 25.2 L37.6 28.8 L35.7 28.8 Z" className="f-glint" opacity=".9" />
              </g>
              <path d="M29 35 H35" className="n s-text" strokeWidth="1.7" strokeLinecap="round" />

              {p.hand === "chin" && (
                <g>
                  <path d="M41 52 L37.5 42 L43 40.5 L47.5 52 Z" className="f-accent" />
                  <path d="M37.5 42 L43 40.5" className="n s-bg" strokeWidth="1.4" />
                  <rect x="35.2" y="35.6" width="8.4" height="5.8" rx="2.8" transform="rotate(-12 39 38.5)" className="f-shade s-bg" strokeWidth="0.9" />
                  <path d="M38 36.3 V40.7 M40.6 36 V40.9" className="n s-bg" strokeWidth="0.7" />
                </g>
              )}
              {p.hand === "fist" && (
                <g>
                  <path d="M45 54 L48 40 L53 41.5 L51 54 Z" className="f-accent" />
                  <path d="M48 40 L53 41.5" className="n s-bg" strokeWidth="1.4" />
                  <circle cx="50.8" cy="36.6" r="3.8" className="f-shade s-bg" strokeWidth="0.9" />
                </g>
              )}
            </g>
          </g>
        </g>
      </g>
    </g>
  );
}
