import { RECORDS } from "../data/content.js";

export default function Record() {
  return (
    <section className="block alt" id="record">
      <div className="wrap">
        <h2>Record</h2>
        <div className="cards">
          {RECORDS.map((r) => (
            <article className="card" key={r.title}>
              <p className="tag">{r.tag}</p>
              <h3>{r.title}</h3>
              <p className="where">{r.where}</p>
              <p>{r.text}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
