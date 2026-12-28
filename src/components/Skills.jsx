import { SKILLS } from "../data/content.js";
import SkillIcon from "./SkillIcon.jsx";

export default function Skills() {
  return (
    <section className="band" id="skills">
      <div className="wrap">
        <header className="head" data-reveal>
          <h2>Skills</h2>
          <p>What I work with</p>
        </header>
        <div className="skills">
          {SKILLS.map((g, i) => (
            <article className="glass skill" key={g.cat} data-reveal style={{ "--i": i }}>
              <h3><span className="tile"><SkillIcon name={g.cat} /></span>{g.cat}</h3>
              <ul className="tags">
                {g.items.map((item, j) => <li key={item} style={{ "--j": j }}><SkillIcon name={item} />{item}</li>)}
              </ul>
              {g.proof && <a className="proof" href="#record">{g.proof}</a>}
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
