import { useLayoutEffect } from "react";

// Every [data-reveal] element waits hidden until it scrolls into view, then plays its CSS animation once.
// Hiding happens here rather than in the CSS, so nothing can stay invisible if this never runs.
export default function useReveal() {
  useLayoutEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const observer = new IntersectionObserver((entries) => {
      for (const { target, isIntersecting, boundingClientRect } of entries) {
        // Also show anything already scrolled past, e.g. after jumping to a section.
        if (!isIntersecting && boundingClientRect.top > 0) continue;
        target.dataset.state = "in";
        observer.unobserve(target);
      }
    }, { rootMargin: "0px 0px -40px 0px" });
    for (const el of document.querySelectorAll("[data-reveal]")) {
      if (el.dataset.state === "in") continue;
      el.dataset.state = "wait";
      observer.observe(el);
    }
    return () => observer.disconnect();
  }, []);
}
