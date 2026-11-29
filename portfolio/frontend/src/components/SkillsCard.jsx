import skills from "../data/skills";

export default function SkillsCard() {
  return (
    <aside className="skills-index">
      <header className="skills-index-header reveal" style={{ "--d": "0.8s" }}>
        <p className="eyebrow">Hands-on experience</p>
        <h2 className="skills-index-title">Technologies Applied Across Projects</h2>
      </header>

      <ul className="skills-index-list">
        {skills.map(({ domain, items }, index) => (
          <li
            className="skills-index-row reveal"
            key={domain}
            style={{ "--d": `${0.86 + index * 0.06}s` }}
          >
            <h3 className="skills-index-domain">{domain}</h3>
            <ul className="skills-index-chips">
              {items.map((name) => <li className="skills-index-chip" key={name}>{name}</li>)}
            </ul>
          </li>
        ))}
      </ul>
    </aside>
  );
}