import SkillsCard from "./SkillsCard";
import SocialLinks from "./SocialLinks";
import GlassName from "./GlassName";
import BuildStory from "./BuildStory/BuildStory";
import "./hero.css";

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
            <a className="hero-cta" href="/ajinkya-cv-pf.pdf" download="Ajinkya's CV.pdf">
              Download CV
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M12 3v12m0 0l-4-4m4 4l4-4M4 21h16" />
              </svg>
            </a>
            <SocialLinks />
          </div>
        </div>

        <BuildStory active={ready} />
      </div>

      <div className="hero-right">
        <SkillsCard />
      </div>
    </section>
  );
}
