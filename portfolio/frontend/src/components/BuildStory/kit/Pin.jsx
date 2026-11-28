// state: problem (amber, pulsing) | taken (dimmed) | solved (teal check)
export default function Pin({ x, y, state }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <g className={`pin pin-${state} a-pop`}>
        {state === "problem" && <circle r="9" className="ring n s-warn" strokeWidth="1.5" />}
        <circle r="9.5" className={state === "solved" ? "f-accent" : "f-warn"} />
        {state === "solved" ? (
          <path d="M-4.2 0.2 L-1.2 3.2 L4.4 -3.4" className="n s-bg" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
        ) : (
          <text y="3.8" textAnchor="middle" fontSize="11" fontWeight="700" className="f-bg">!</text>
        )}
      </g>
    </g>
  );
}
