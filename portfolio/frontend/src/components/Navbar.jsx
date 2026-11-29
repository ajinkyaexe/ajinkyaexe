import { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";

const ITEMS = [
  { id: "home", label: "Home", scrollTarget: "#home" },
  { id: "work", label: "Work", scrollTarget: "#work .work-head" },
  { id: "contact", label: "Contact", scrollTarget: "#contact .contact-inner" },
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

  // a short last section (Contact) may never reach the middle band, so at the page bottom it wins
  useEffect(() => {
    const onScroll = () => {
      const atBottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 6;
      if (atBottom) setActive(ITEMS.length - 1);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const go = (i) => {
    setActive(i);
    const target = document.querySelector(ITEMS[i].scrollTarget);
    if (!target) return;
    if (i === 0) {
      target.scrollIntoView({ behavior: "smooth" });
      return;
    }

    const navBottom = navRef.current?.getBoundingClientRect().bottom ?? 0;
    const targetTop = target.getBoundingClientRect().top + window.scrollY;
    window.scrollTo({
      top: targetTop - navBottom - 16,
      behavior: "smooth",
    });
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
