// Same row pattern as the skills card (label + value), so both cards read as one family.
export default function EducationCard() {
  return (
    <aside className="edu-card reveal" style={{ "--d": "0.6s" }}>
      <p className="eyebrow">Education</p>
      <h2 className="edu-degree">Bachelor of Engineering</h2>

      <div className="skills-row">
        <h3 className="skills-label">Field</h3>
        <p className="edu-val">Electronics &amp; Telecommunication</p>
      </div>
      <div className="skills-row">
        <h3 className="skills-label">Result</h3>
        <ul className="chips">
          <li className="chip">First Class with Distinction</li>
          <li className="chip">8.74 SGPA</li>
        </ul>
      </div>
      <div className="skills-row">
        <h3 className="skills-label">Duration</h3>
        <ul className="chips">
          <li className="chip">2022 – 2026</li>
        </ul>
      </div>
    </aside>
  );
}
