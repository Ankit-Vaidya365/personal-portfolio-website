import RoleTyper from "./RoleTyper.jsx";
import SkillIcon from "./SkillIcon.jsx";
import { FACTS } from "../data/content.js";

export default function Hero() {
  return (
    <section className="hero" id="home">
      <div className="wrap hero-grid">
        <div className="hero-copy">
          <p className="status">Open to cybersecurity and IT roles</p>
          <h1>Ankit Vaidya</h1>
          <RoleTyper />
          <p className="lede">Cybersecurity enthusiast with a growing foundation in ethical hacking, network security and full-stack web development, and a keen interest in AI.</p>
          <div className="actions">
            <a className="btn primary" href="#contact">Get in touch</a>
            <a className="btn" href="#record">See my record</a>
          </div>
          <dl className="facts">
            {FACTS.map(([term, detail]) => (
              <div className="glass" key={term}><dt>{term}</dt><dd>{detail}</dd></div>
            ))}
          </dl>
        </div>
        <div className="visual">
          <div className="frame">
            <img className="portrait" src="/image/ankit.jpeg" width="1080" height="1226" fetchPriority="high"
              alt="Portrait of Ankit Vaidya in a light pink blazer and white shirt" />
          </div>
          <p className="badge top-badge" aria-hidden="true"><SkillIcon name="Leadership" />CTF winner 2026</p>
          <p className="badge low-badge" aria-hidden="true"><SkillIcon name="Kali Linux" />Kali Linux</p>
        </div>
      </div>
    </section>
  );
}
