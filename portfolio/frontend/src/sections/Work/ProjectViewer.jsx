import { useEffect, useRef, useState } from "react";
import Writeup from "./Writeup";

function PreviewLoader({ cover, active }) {
  const [sec, setSec] = useState(0);

  useEffect(() => {
    if (!active) return;
    const t = setInterval(() => setSec((s) => s + 1), 1000);
    return () => clearInterval(t);
  }, [active]);

  return (
    <div className="frame-status">
      {cover && <img src={cover} alt="" />}
      <div className="pl">
        <span className="pl-spin" aria-hidden="true" />
        <p className="pl-title">
          Loading preview
          <span className="pl-dots"><i>.</i><i>.</i><i>.</i></span>
        </p>
        <p className="pl-sub">
          {sec < 60
            ? "This may take up to a minute. The free server sleeps when idle and needs to wake up."
            : "Taking longer than usual. You can open the project in a new tab instead."}
        </p>
        <p className="pl-time">{sec}s</p>
      </div>
    </div>
  );
}

export default function ProjectViewer({ project }) {
  const { name, tagline, live, github, tech, points, details, cover } = project;
  const [visible, setVisible] = useState(false);
  const [mounted, setMounted] = useState(false);
  const [loaded, setLoaded] = useState(false);
  const [big, setBig] = useState(false);
  const [open, setOpen] = useState(false);
  const bodyRef = useRef(null);
  const moreRef = useRef(null);
  const scrollTimer = useRef(null);

  const host = live ? new URL(live).host : "no web preview";

  useEffect(() => {
    const el = bodyRef.current;
    if (!live || !el) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setVisible(true);
          io.disconnect();
        }
      },
      { threshold: 0.2 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, [live]);

  useEffect(() => {
    if (!visible) return;
    const t = setTimeout(() => setMounted(true), 350);
    return () => clearTimeout(t);
  }, [visible]);

  useEffect(() => () => clearTimeout(scrollTimer.current), []);

  // Open/close the write-up. When opening, scroll down just enough (after the
  // card has finished growing) so the new text is on screen without manual scrolling.
  const toggleDetails = () => {
    const next = !open;
    setOpen(next);
    if (!next) return;
    clearTimeout(scrollTimer.current);
    scrollTimer.current = setTimeout(() => {
      const el = moreRef.current;
      if (!el) return;
      const r = el.getBoundingClientRect();
      const hiddenBelow = r.bottom - window.innerHeight + 32; // how far the bottom is off-screen
      const roomAbove = r.top - 110;                          // never push the text under the navbar
      if (hiddenBelow > 0) {
        window.scrollBy({ top: Math.min(hiddenBelow, Math.max(roomAbove, 0)), behavior: "smooth" });
      }
    }, 520);
  };

  return (
    <div className="viewer">
      <div className={`frame ${big ? "big" : ""}`}>
        <div className="frame-bar">
          <span className={`dot${big ? " on" : ""}`} aria-hidden="true" />
          <span className="frame-url">{host}</span>
          {live && (
            <span className="frame-actions">
              <button onClick={() => setBig((b) => !b)}>{big ? "Minimize" : "Expand"}</button>
              <a href={live} target="_blank" rel="noreferrer">Open ↗</a>
            </span>
          )}
        </div>

        <div className="frame-body" ref={bodyRef}>
          {live ? (
            <>
              {!loaded && <PreviewLoader cover={cover} active={mounted} />}
              {mounted && (
                <iframe
                  src={live}
                  title={name}
                  allow="geolocation"
                  referrerPolicy="no-referrer"
                  sandbox="allow-scripts allow-same-origin allow-forms allow-popups"
                  onLoad={() => setLoaded(true)}
                />
              )}
            </>
          ) : cover ? (
            <img className="still" src={cover} alt={`${name} overview`} />
          ) : (
            <div className="frame-status">No preview available</div>
          )}
        </div>
      </div>

      <div className="details">
        <div className="details-top">
          <div>
            <h3>{name}</h3>
            <p className="tagline">{tagline}</p>
            <ul className="tags">
              {tech.map((t) => <li key={t}>{t}</li>)}
            </ul>
          </div>
          <div className="links">
            {live && <a className="btn primary" href={live} target="_blank" rel="noreferrer">Live ↗</a>}
            {github && <a className="btn" href={github} target="_blank" rel="noreferrer">GitHub ↗</a>}
          </div>
        </div>

        <dl className="points">
          {points.map((pt) => (
            <div className="point" key={pt.label}>
              <dt>{pt.label}</dt>
              <dd>{pt.text}</dd>
            </div>
          ))}
        </dl>

        {details && (
          <>
            <div className="more-toggle">
              <button className="btn more-btn" aria-expanded={open} onClick={toggleDetails}>
                {open ? "Hide write-up ↑" : "Detailed write-up ↓"}
              </button>
            </div>

            <div className={`more ${open ? "open" : ""}`} ref={moreRef} aria-hidden={!open}>
              <div className="more-inner">
                <div className="more-body">
                  <h4 className="eyebrow">In detail</h4>
                  <Writeup data={details} />
                </div>
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
