import { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";

const ITEMS = [
  { id: "home", label: "Home" },
  { id: "work", label: "Work" },
];

export default function Navbar() {
  const [active, setActive] = useState(0);
  const [line, setLine] = useState({ x: 0, w: 0 });
  const navRef = useRef(null);
  const refs = useRef([]);

  const measure = useCallback(() => {
    const el = refs.current[active];
    if (el) setLine({ x: el.offsetLeft, w: el.offsetWidth });
  }, [active]);

  useLayoutEffect(() => { measure(); }, [measure]);

  useEffect(() => {
    window.addEventListener("resize", measure);
    document.fonts?.ready.then(measure);
    return () => window.removeEventListener("resize", measure);
  }, [measure]);

  // Publishes --name-x: the screen x of the gap between Home and Work.
  // hero.css starts the name ("A") exactly there on desktop.
  useEffect(() => {
    const sync = () => {
      const nav = navRef.current, a = refs.current[0], b = refs.current[1];
      if (!nav || !a || !b) return;
      const mid = (a.offsetLeft + a.offsetWidth + b.offsetLeft) / 2;
      const x = nav.getBoundingClientRect().left + nav.clientLeft + mid;
      document.documentElement.style.setProperty("--name-x", `${Math.round(x)}px`);
    };
    sync();
    window.addEventListener("resize", sync);
    document.fonts?.ready.then(sync);
    return () => window.removeEventListener("resize", sync);
  }, []);

  // the section crossing the middle of the screen is the active one
  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (e.isIntersecting)
            setActive(ITEMS.findIndex((i) => i.id === e.target.id));
        }),
      { rootMargin: "-45% 0px -45% 0px" }
    );
    ITEMS.forEach(({ id }) => {
      const el = document.getElementById(id);
      if (el) io.observe(el);
    });
    return () => io.disconnect();
  }, []);

  const go = (i) => {
    setActive(i);
    document.getElementById(ITEMS[i].id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <nav className="nav" ref={navRef}>
      {ITEMS.map(({ id, label }, i) => (
        <button
          key={id}
          ref={(el) => (refs.current[i] = el)}
          className={`nav-btn ${active === i ? "active" : ""}`}
          onClick={() => go(i)}
        >
          {label}
        </button>
      ))}
      <span
        className="nav-line"
        style={{ transform: `translateX(${line.x}px) scaleX(${line.w})` }}
      />
    </nav>
  );
}
