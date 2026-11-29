import { useState } from "react";
import projects from "../../projects";
import ProjectList from "./ProjectList";
import ProjectViewer from "./ProjectViewer";
import "./work.css";

export default function Work() {
  const [activeId, setActiveId] = useState(projects[0]?.id);
  const project = projects.find((p) => p.id === activeId);

  return (
    <section id="work" className="work">
      <header className="work-head reveal" style={{ "--d": "1s" }}>
        <p className="eyebrow">Selected work</p>
        <h2 className="work-title">Projects</h2>
      </header>
      <div className="work-grid reveal" style={{ "--d": "1.2s" }}>
        <ProjectList projects={projects} activeId={activeId} onSelect={setActiveId} />
        {/* key remounts the viewer, which destroys the previous iframe */}
        {project && <ProjectViewer key={project.id} project={project} />}
      </div>
    </section>
  );
}