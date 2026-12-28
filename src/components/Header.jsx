import { NAV } from "../data/content.js";

export default function Header() {
  return (
    <header className="top">
      <div className="wrap top-inner">
        <a className="brand" href="#home" aria-label="Ankit Vaidya, home">AV<span>/</span></a>
        <nav className="nav" aria-label="Sections">
          {NAV.map((n) => <a key={n} href={`#${n.toLowerCase()}`}>{n}</a>)}
        </nav>
      </div>
    </header>
  );
}
