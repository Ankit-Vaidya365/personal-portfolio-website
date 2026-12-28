import { EDUCATION, LANGUAGES } from "../data/content.js";

function Years({ from, to }) {
  const now = Math.min(to, Math.max(from, new Date().getFullYear()));
  const years = Array.from({ length: to - from + 1 }, (_, i) => from + i);
  const note = (y) => (y === now ? "Now" : y === from ? "Started" : y === to ? "Finishes" : "");

  return (
    <ol className="years" aria-label="Progress through the degree">
      {years.map((y, i) => (
        <li key={y} className={y < now ? "done" : undefined} aria-current={y === now ? "date" : undefined} style={{ "--j": i }}>
          {y}<small>{note(y)}</small>
        </li>
      ))}
    </ol>
  );
}

export default function Education() {
  return (
    <section className="band" id="education">
      <div className="wrap">
        <header className="head" data-reveal>
          <h2>Education</h2>
          <p>Where I study and studied</p>
        </header>
        <ol className="timeline">
          {EDUCATION.map((e, i) => (
            <li key={e.title} data-reveal style={{ "--i": i * 2 }}>
              <div className="glass step">
                <p className="when">{e.when}</p>
                <h3>{e.title}</h3>
                <p className="muted">{e.place}</p>
                {e.years && <Years from={e.years[0]} to={e.years[1]} />}
              </div>
            </li>
          ))}
        </ol>
        <div className="langs" data-reveal>
          <h3>Languages, all fluent</h3>
          <ul className="tags">
            {LANGUAGES.map((l) => (
              <li key={l.name}>
                <span lang={l.lang}>{l.native}</span>
                {l.native !== l.name && <span className="muted">{l.name}</span>}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
