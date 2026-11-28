import { useEffect, useState } from "react";

const WORD = "Welcome";

export default function Loader({ onFinish }) {
  const [done, setDone] = useState(false);

  useEffect(() => {
    const t1 = setTimeout(() => {
      setDone(true);
      onFinish();
    }, 2400);
    return () => clearTimeout(t1);
  }, [onFinish]);

  return (
    <div id="loader" className={done ? "done" : ""}>
      <div className="loader-wordmark">
        {WORD.split("").map((ch, i) => (
          <span key={i} style={{ animationDelay: `${0.1 + i * 0.1}s` }}>
            {ch}
          </span>
        ))}
      </div>
      <div className="loader-line"></div>
      <div className="loader-sub">Engineer</div>
    </div>
  );
}