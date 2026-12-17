"use client";

import { useEffect } from "react";

/**
 * Lightweight replacement for the WOW.js scroll-reveal behavior.
 * It observes every `.wow` element and toggles the `animated` class
 * (as WOW.js does) when the element enters the viewport, honouring
 * the `data-wow-delay` attribute via `animation-delay`.
 */
export default function ScrollReveal() {
  useEffect(() => {
    const elements = Array.from(
      document.querySelectorAll<HTMLElement>(".wow"),
    );

    if (elements.length === 0) return;

    elements.forEach((el) => {
      const delay = el.getAttribute("data-wow-delay");
      if (delay) {
        el.style.animationDelay = delay;
      }
      el.style.visibility = "hidden";
    });

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const el = entry.target as HTMLElement;
            el.classList.add("animated");
            el.style.visibility = "visible";
            observer.unobserve(el);
          }
        });
      },
      { threshold: 0.15 },
    );

    elements.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  return null;
}
