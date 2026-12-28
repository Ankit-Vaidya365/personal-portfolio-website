import { useEffect, useState } from "react";
import { ROLES } from "../data/content.js";

// Types through every role once, then settles on the first.
export default function RoleTyper() {
  const [index, setIndex] = useState(0);
  const [length, setLength] = useState(ROLES[0].length);
  const [deleting, setDeleting] = useState(false);
  const [looped, setLooped] = useState(false);
  const word = ROLES[index];

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const full = !deleting && length === word.length;
    if (full && looped) return;
    const delay = full ? 1600 : deleting ? 35 : 70;
    const timer = setTimeout(() => {
      if (full) setDeleting(true);
      else if (deleting && length === 0) {
        const next = (index + 1) % ROLES.length;
        setDeleting(false);
        setIndex(next);
        if (next === 0) setLooped(true);
      } else setLength((n) => n + (deleting ? -1 : 1));
    }, delay);
    return () => clearTimeout(timer);
  }, [length, deleting, word, index, looped]);

  return (
    <p className="roles">
      <span className="sr">{ROLES.join(", ")}</span>
      <span aria-hidden="true">{word.slice(0, length)}<span className="caret" /></span>
    </p>
  );
}
