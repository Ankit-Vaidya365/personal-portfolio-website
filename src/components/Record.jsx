import { RECORDS } from "../data/content.js";

const ART = {
  flag: (
    <svg viewBox="54 10 238 190" aria-hidden="true">
      <path d="M58 14v186" stroke="var(--blush)" strokeWidth="8" strokeLinecap="round" />
      <g className="hoist"><g className="cloth">
        <path d="M62 24c70-34 122 32 226 0l-34 56 34 56c-104 32-156-34-226 0z" fill="var(--flag)" />
        <path d="M150 21c42 11 80 19 138 3l-34 56 34 56c-58 16-96 8-138-3z" fill="#d94a38" />
      </g></g>
    </svg>
  ),
  browser: (
    <svg viewBox="24 20 272 180" aria-hidden="true">
      <path d="M24 34a14 14 0 0 1 14-14h244a14 14 0 0 1 14 14v166H24z" fill="#3a3237" />
      <path d="M24 34a14 14 0 0 1 14-14h244a14 14 0 0 1 14 14v18H24z" fill="var(--studio)" />
      <g fill="var(--blush)"><circle cx="42" cy="36" r="4" /><circle cx="56" cy="36" r="4" /><circle cx="70" cy="36" r="4" /></g>
      <rect className="draw" x="44" y="72" width="104" height="14" rx="3" fill="var(--blush)" />
      <path className="draw" style={{ "--j": 1 }} d="M44 104h92M44 120h76" stroke="var(--studio-light)" strokeWidth="6" strokeLinecap="round" />
      <rect className="pop" style={{ "--j": 2 }} x="44" y="142" width="54" height="20" rx="4" fill="var(--flag)" />
      <g className="pop" style={{ "--j": 3 }}>
        <rect x="176" y="72" width="100" height="90" rx="4" fill="var(--blush-deep)" />
        <path d="M176 162l34-44 24 28 16-18 26 34z" fill="var(--studio)" />
      </g>
    </svg>
  ),
};

// Same motion as @keyframes wave in index.css.
const SWING = [
  { transform: "none", easing: "ease-out" },
  { transform: "skewY(-3deg) scaleX(0.985)", offset: 0.25, easing: "ease-in-out" },
  { transform: "skewY(3deg) scaleX(0.985)", offset: 0.75, easing: "ease-in" },
  { transform: "none" },
];

// Whole swings only, repeated while the card is hovered, so the flag always starts and stops at rest.
function swing(card) {
  const cloth = card.querySelector(".cloth");
  const allowed = window.matchMedia("(hover: hover) and (prefers-reduced-motion: no-preference)").matches;
  if (!allowed || !card.matches(":hover") || cloth.getAnimations().length) return;
  cloth.animate(SWING, 3200).onfinish = () => swing(card);
}

const wave = {
  onPointerEnter: (e) => swing(e.currentTarget),
  onAnimationEnd: (e) => { if (e.animationName === "wave") swing(e.currentTarget); },
};

export default function Record() {
  return (
    <section className="band" id="record">
      <div className="wrap">
        <header className="head" data-reveal>
          <h2>Record</h2>
          <p>What I have done so far</p>
        </header>
        <div className="cards">
          {RECORDS.map((r, i) => (
            <article className="glass card" key={r.title} data-reveal style={{ "--i": i }} {...(r.art === "flag" && wave)}>
              <div className="art">{ART[r.art]}</div>
              <p className="tag">{r.tag}</p>
              <h3>{r.title}</h3>
              <p className="muted">{r.where}</p>
              <p className="text">{r.text}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
