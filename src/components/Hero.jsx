import RoleTyper from "./RoleTyper.jsx";
import Terminal from "./Terminal.jsx";
import { FACTS } from "../data/content.js";

export default function Hero() {
  return (
    <section className="hero" id="home">
      <div className="wrap hero-grid">
        <div className="hero-copy">
          <img className="portrait" src="/image/ankit.jpeg" width="1080" height="1226"
            alt="Portrait of Ankit Vaidya in a light pink blazer and white shirt" />
          <p className="eyebrow">Imadol, Lalitpur · Nepal</p>
          <h1>Ankit Vaidya</h1>
          <RoleTyper />
          <p className="lede">Cybersecurity enthusiast with a growing foundation in ethical hacking, network security and full-stack web development, and a keen interest in AI.</p>
          <div className="actions">
            <a className="btn primary" href="#contact">Get in touch</a>
            <a className="btn" href="#record">See my record</a>
          </div>
          <dl className="facts">
            {FACTS.map(([term, detail]) => (
              <div key={term}><dt>{term}</dt><dd>{detail}</dd></div>
            ))}
          </dl>
        </div>
        <Terminal />
      </div>
    </section>
  );
}
