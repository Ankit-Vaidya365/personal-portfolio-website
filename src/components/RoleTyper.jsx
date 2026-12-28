import { useEffect, useState } from "react";
import { ROLES } from "../data/content.js";

export default function RoleTyper() {
  const [index, setIndex] = useState(0);
  const [length, setLength] = useState(ROLES[0].length);
  const [deleting, setDeleting] = useState(false);
  const word = ROLES[index];

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const full = !deleting && length === word.length;
    const delay = full ? 1600 : deleting ? 35 : 70;
    const timer = setTimeout(() => {
      if (full) setDeleting(true);
      else if (deleting && length === 0) {
        setDeleting(false);
        setIndex((i) => (i + 1) % ROLES.length);
      } else setLength((n) => n + (deleting ? -1 : 1));
    }, delay);
    return () => clearTimeout(timer);
  }, [length, deleting, word]);

  return (
    <p className="roles">
      <span>{word.slice(0, length)}</span>
      <span className="caret" aria-hidden="true" />
    </p>
  );
}
