import skills from "../data/skills";

export default function SkillsCard() {
  return (
    <aside className="skills-card reveal" style={{ "--d": "0.8s" }}>
      <p className="eyebrow">Hands-on experience</p>
      <h2 className="skills-title">Built, shipped &amp; deployed</h2>

      <div className="skills-list">
        {skills.map(({ domain, items }) => (
          <div className="skills-row" key={domain}>
            <h3 className="skills-label">{domain}</h3>
            <ul className="chips">
              {items.map((name) => (
                <li className="chip" key={name}>{name}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </aside>
  );
}