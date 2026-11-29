// import { useEffect, useState } from "react";

// const WORD = "WELCOME";

// export default function Loader({ onFinish }) {
//   const [done, setDone] = useState(false);

//   useEffect(() => {
//     const t1 = setTimeout(() => {
//       setDone(true);
//       onFinish();
//     }, 1200);
//     return () => clearTimeout(t1);
//   }, [onFinish]);

//   return (
//     <div id="loader" className={done ? "done" : ""}>
//       <div className="loader-wordmark">
//         {WORD.split("").map((ch, i) => (
//           <span key={i} style={{ animationDelay: `${0.1 + i * 0.1}s` }}>
//             {ch}
//           </span>
//         ))}
//       </div>
//       <div className="loader-line"></div>
//       <div className="loader-sub">Explore, Understand, Create</div>
//     </div>
//   );
// }


import { useEffect, useState } from "react";
import "./loader.css";

const WELCOME = "WELCOME";
const STEPS = ["Explore", "Understand", "Create"]; // your caption, now the three beats
const REVEAL_AT = 1900;          // ms until the page starts appearing (onFinish is called here)
const SHUTTER = 800;             // ms the two halves take to slide away
const ONCE_PER_SESSION = false;  // true = skip the loader for repeat visits in the same tab

const seen = () => {
  try { return sessionStorage.getItem("ld-seen"); } catch { return null; }
};
const markSeen = () => {
  try { sessionStorage.setItem("ld-seen", "1"); } catch { /* private mode: ignore */ }
};

export default function Loader({ onFinish }) {
  const [phase, setPhase] = useState("in"); // in -> out (shutter opens) -> gone (unmounted)

  useEffect(() => {
    const skip = ONCE_PER_SESSION && seen();
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const reveal = skip ? 0 : reduced ? 500 : REVEAL_AT;
    const shutter = skip || reduced ? 0 : SHUTTER;

    document.body.style.overflow = "hidden"; // no scrolling behind the loader
    const t1 = setTimeout(() => {
      setPhase("out");
      markSeen();
      onFinish();
    }, reveal);
    const t2 = setTimeout(() => {
      setPhase("gone");
      document.body.style.overflow = "";
    }, reveal + shutter + 50);

    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
      document.body.style.overflow = "";
    };
  }, [onFinish]);

  if (phase === "gone") return null; // nothing left in the page afterwards

  return (
    <div className={`ld ${phase === "out" ? "out" : ""}`} role="status" aria-label="Loading portfolio">
      {/* two halves = the shutter; each carries its half of the site's grid */}
      <div className="ld-half top"><div className="ld-grid" /></div>
      <div className="ld-half bot"><div className="ld-grid" /></div>

      <div className="ld-seam"><i /></div>

      <div className="ld-core" aria-hidden="true">
        <p className="ld-eyebrow">
          {WELCOME.split("").map((ch, i) => (
            <span key={i} style={{ "--i": i }}>{ch}</span>
          ))}
        </p>
        <ol className="ld-steps">
          {STEPS.map((w, i) => (
            <li className="ld-row" key={w} style={{ "--i": i }}>
              <span className="ld-n">{String(i + 1).padStart(2, "0")}</span>
              <span className="ld-wm"><span className="ld-w">{w}</span></span>
            </li>
          ))}
        </ol>
      </div>

      <div className="ld-low" aria-hidden="true">
        <span className="ld-count">
          {STEPS.map((_, i) => (
            <span className="ld-c" key={i} style={{ "--i": i }}>
              {String(i + 1).padStart(2, "0")} / {String(STEPS.length).padStart(2, "0")}
            </span>
          ))}
        </span>
        <span className="ld-cap">Loading portfolio</span>
      </div>
    </div>
  );
}