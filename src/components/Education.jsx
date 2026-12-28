import { EDUCATION, LANGUAGES } from "../data/content.js";

export default function Education() {
  return (
    <section className="block alt" id="education">
      <div className="wrap two">
        <h2>Education</h2>
        <ol className="timeline">
          {EDUCATION.map((e) => (
            <li key={e.title}>
              <p className="when">{e.when}</p>
              <h3>{e.title}</h3>
              <p>{e.place}</p>
            </li>
          ))}
        </ol>
      </div>
      <div className="wrap langs">
        <h3>Languages</h3>
        <ul>{LANGUAGES.map((l) => <li key={l}>{l} <span>Fluent</span></li>)}</ul>
      </div>
    </section>
  );
}
