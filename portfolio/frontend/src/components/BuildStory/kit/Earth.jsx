// Wireframe globe. Meridians "rotate" by scaling on X (transform only).
export default function Earth({ cx, cy, r }) {
  const lats = [-0.55, 0, 0.55];
  const mers = [0.25, 0.7, 0.98]; // static look; the animation takes over in the browser
  return (
    <g transform={`translate(${cx} ${cy})`}>
      <circle r={r} className="f-s2 s-muted" strokeWidth="1.8" strokeOpacity=".75" />
      {lats.map((t) => {
        const rx = Math.sqrt(1 - t * t) * r;
        return <ellipse key={t} cx="0" cy={t * r} rx={rx} ry={rx * 0.2} className="n s-wire" strokeWidth="1" />;
      })}
      {mers.map((k, i) => (
        <ellipse key={i} rx={r} ry={r} transform={`scale(${k} 1)`} className="mer n s-wire" strokeWidth="1" style={{ animationDelay: `${-i * 3}s` }} />
      ))}
    </g>
  );
}
