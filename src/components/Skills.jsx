import { useState } from "react";
import { SKILLS } from "../data/content.js";

export default function Skills() {
  const [active, setActive] = useState("All");
  const shown = SKILLS.filter((g) => active === "All" || g.cat === active);

  return (
    <section className="block" id="skills">
      <div className="wrap">
        <h2>Skills</h2>
        <div className="tabs" role="tablist" aria-label="Skill categories">
          {["All", ...SKILLS.map((g) => g.cat)].map((name) => (
            <button key={name} type="button" role="tab" aria-selected={name === active}
              onClick={() => setActive(name)}>{name}</button>
          ))}
        </div>
        <ul className="skill-list">
          {shown.flatMap((g) => g.items.map((item) => (
            <li key={item}><small>{g.cat}</small>{item}</li>
          )))}
        </ul>
      </div>
    </section>
  );
}
