import EducationCard from "./EducationCard";
import SkillsCard from "./SkillsCard";
import SocialLinks from "./SocialLinks";
import GlassName from "./GlassName";
import BuildStory from "./BuildStory/BuildStory";
import "./hero.css";

const goWork = () =>
  document.getElementById("work")?.scrollIntoView({ behavior: "smooth" });

export default function Hero({ ready }) {
  return (
    <section id="home" className="hero">
      <div className="hero-left">
        <div className="hero-id">
          <h1 className="hero-name reveal" style={{ "--d": "0.2s" }} aria-label="Ajinkya Darekar">
            <GlassName />
          </h1>
          <p className="hero-role reveal" style={{ "--d": "0.4s" }}>
            Engineer <span></span>
          </p>
          <div className="hero-rule reveal" style={{ "--d": "0.5s" }}></div>
          <div className="hero-actions reveal" style={{ "--d": "0.7s" }}>
            <button className="hero-cta" onClick={goWork}>View work ↓</button>
            <SocialLinks />
          </div>
        </div>

        <BuildStory active={ready} />
      </div>

      <div className="hero-right">
        <EducationCard />
        <SkillsCard />
      </div>
    </section>
  );
}
