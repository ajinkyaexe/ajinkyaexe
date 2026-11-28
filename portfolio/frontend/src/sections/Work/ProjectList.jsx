export default function ProjectList({ projects, activeId, onSelect }) {
  return (
    <ul className="plist">
      {projects.map((p, i) => (
        <li key={p.id}>
          <button
            className={`pitem ${p.id === activeId ? "active" : ""}`}
            onClick={() => onSelect(p.id)}
          >
            <span className="pnum">{String(i + 1).padStart(2, "0")}</span>
            <span className="pname">{p.name}</span>
            <span className="ptag">{p.tagline}</span>
          </button>
        </li>
      ))}
    </ul>
  );
}