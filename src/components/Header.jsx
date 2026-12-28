import { useEffect, useRef, useState } from "react";
import { NAV } from "../data/content.js";

const idOf = (name) => name.toLowerCase();

export default function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState("");
  const toggle = useRef(null);

  // Active is the last section to pass a line near the top of the screen. At the very bottom, short
  // sections never get that far, so take the one just picked from the menu, or else the last one.
  useEffect(() => {
    const onScroll = () => {
      const sections = ["home", ...NAV.map(idOf)].map((id) => document.getElementById(id)).filter(Boolean);
      let current = sections.filter((s) => s.getBoundingClientRect().top <= Math.min(window.innerHeight * 0.4, 240)).at(-1);
      if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2) {
        const picked = sections.find((s) => `#${s.id}` === window.location.hash);
        current = picked && picked.getBoundingClientRect().top >= 0 ? picked : sections.at(-1);
      }
      setScrolled(window.scrollY > 8);
      setActive(current?.id ?? "");
    };
    const events = ["scroll", "resize", "hashchange"];
    onScroll();
    for (const name of events) window.addEventListener(name, onScroll, { passive: true });
    return () => {
      for (const name of events) window.removeEventListener(name, onScroll);
    };
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e) => {
      if (e.key !== "Escape") return;
      setOpen(false);
      toggle.current?.focus();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open]);

  return (
    <header className={`top${scrolled || open ? " solid" : ""}`}>
      <div className="wrap top-inner">
        <a className="brand" href="#home" onClick={() => setOpen(false)}>Ankit Vaidya</a>
        <button className="menu" type="button" ref={toggle} aria-expanded={open} aria-controls="nav"
          onClick={() => setOpen(!open)}>{open ? "Close" : "Menu"}</button>
        <nav className={`nav${open ? " open" : ""}`} id="nav" aria-label="Sections">
          {NAV.map((n) => (
            <a key={n} href={`#${idOf(n)}`} aria-current={active === idOf(n) ? "true" : undefined}
              onClick={() => setOpen(false)}>{n}</a>
          ))}
        </nav>
      </div>
    </header>
  );
}
