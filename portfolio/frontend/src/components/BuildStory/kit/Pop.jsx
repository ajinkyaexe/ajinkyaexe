// Animates children (drawn in WORLD coordinates) about the point `at`.
// kind: pop | fade | rise.  d = delay in seconds.
export default function Pop({ at = [0, 0], d = 0, kind = "pop", children }) {
  return (
    <g transform={`translate(${at[0]} ${at[1]})`}>
      <g className={`a-${kind}`} style={{ "--d": `${d}s` }}>
        <g transform={`translate(${-at[0]} ${-at[1]})`}>{children}</g>
      </g>
    </g>
  );
}
