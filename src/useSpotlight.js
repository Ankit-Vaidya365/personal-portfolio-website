import { useEffect } from "react";

// Tells the .glass card under the mouse where the pointer is, so CSS can light it from there.
export default function useSpotlight() {
  useEffect(() => {
    const move = (e) => {
      const card = e.pointerType === "mouse" && e.target.closest?.(".glass");
      if (!card) return;
      const box = card.getBoundingClientRect();
      card.style.setProperty("--mx", `${e.clientX - box.left}px`);
      card.style.setProperty("--my", `${e.clientY - box.top}px`);
    };
    document.addEventListener("pointermove", move, { passive: true });
    return () => document.removeEventListener("pointermove", move);
  }, []);
}
