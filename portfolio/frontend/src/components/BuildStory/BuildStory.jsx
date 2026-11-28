import { useEffect, useRef, useState } from "react";
import { SCENES, CAMERAS } from "./script";
import VIEWS from "./scenes";
import World from "./World";
import "./build-story.css";

// only scenes that exist play; Drop B simply registers more
const ACTIVE = SCENES.filter((s) => VIEWS[s.id]);

/** Pure drawing of one scene (also used for still-frame checks). */
export function Stage({ scene, loop = 0, epoch = 0, late = false }) {
  const cam = CAMERAS[scene.cam];
  const tx = 400 - cam.x * cam.s;
  const ty = 250 - cam.y * cam.s;
  const View = VIEWS[scene.id];
  return (
    <svg
      className="bs-svg"
      viewBox="0 0 800 500"
      preserveAspectRatio="xMidYMid meet"
      role="img"
      aria-label="Animation of how I build software: spot a problem, plan, design, develop, test and ship."
    >
      <g
        className="bs-cam"
        transform={`translate(${tx} ${ty}) scale(${cam.s})`}
        style={{ transform: `translate(${tx}px, ${ty}px) scale(${cam.s})` }}
      >
        <World pose={late && scene.then ? scene.then.pose : scene.pose} pin={scene.pin} loop={loop} />
        <View key={`${loop}-${scene.id}-${epoch}`} />
      </g>
    </svg>
  );
}

export default function BuildStory({ active = true }) {
  const [i, setI] = useState(0);
  const [loop, setLoop] = useState(0);
  const [epoch, setEpoch] = useState(0);
  const [go, setGo] = useState(false);
  const [inView, setInView] = useState(false);
  const [hidden, setHidden] = useState(() => document.hidden);
  const [late, setLate] = useState(false);
  const [reduced, setReduced] = useState(() => window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  const ref = useRef(null);

  const playing = active && go && inView && !hidden && !reduced;

  // wait for the page's own fade-in before the first scene starts
  useEffect(() => {
    if (!active) return;
    const t = setTimeout(() => setGo(true), 1100);
    return () => clearTimeout(t);
  }, [active]);

  useEffect(() => {
    const io = new IntersectionObserver(([e]) => setInView(e.isIntersecting), { threshold: 0.25 });
    if (ref.current) io.observe(ref.current);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    const onVis = () => setHidden(document.hidden);
    document.addEventListener("visibilitychange", onVis);
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const onMq = () => setReduced(mq.matches);
    mq.addEventListener("change", onMq);
    return () => {
      document.removeEventListener("visibilitychange", onVis);
      mq.removeEventListener("change", onMq);
    };
  }, []);

  // restart the current scene whenever playback resumes, so visuals and timer stay in sync
  useEffect(() => {
    if (playing) setEpoch((e) => e + 1);
  }, [playing]);

  useEffect(() => {
    if (!playing) return;
    const next = (i + 1) % ACTIVE.length;
    const t = setTimeout(() => {
      setI(next);
      if (next === 0) setLoop((l) => l + 1);
    }, ACTIVE[i].ms);
    return () => clearTimeout(t);
  }, [playing, i]);

  const idx = reduced ? ACTIVE.length - 1 : i; // reduced motion: one still, final frame
  const scene = ACTIVE[idx];

  // optional mid-scene pose change (e.g. the fist-raise once it ships)
  useEffect(() => {
    setLate(reduced && !!scene.then);
    if (!playing || !scene.then) return;
    const t = setTimeout(() => setLate(true), scene.then.at);
    return () => clearTimeout(t);
  }, [playing, idx, epoch, reduced]); // eslint-disable-line react-hooks/exhaustive-deps
  const number = SCENES.findIndex((s) => s.id === scene.id) + 1;

  return (
    <div ref={ref} className={`bs reveal ${playing ? "" : "paused"}`} style={{ "--d": "0.9s" }}>
      <div className="bs-view">
        <Stage scene={scene} loop={loop} epoch={epoch} late={late} />
      </div>
      <div className="bs-bar">
        <p className="bs-cap">
          <span className="bs-num">{String(number).padStart(2, "0")}</span>
          <span key={scene.id} className="bs-txt">{scene.caption}</span>
        </p>
        <ul className="bs-rail" aria-hidden="true">
          {ACTIVE.map((s, n) => (
            <li key={s.id} className={n === idx ? "on" : n < idx ? "done" : ""} />
          ))}
        </ul>
      </div>
    </div>
  );
}
