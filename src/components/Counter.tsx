"use client";

import { useEffect, useRef } from "react";
import { counterStats, type CounterStat } from "@/data/content";

function CounterItem({ badge, value, unit, label, delay }: CounterStat) {
  const numberRef = useRef<HTMLSpanElement>(null);
  const isNumeric = typeof value === "number";

  useEffect(() => {
    if (!isNumeric) return;
    const el = numberRef.current;
    if (!el) return;

    if (value === 0) {
      el.textContent = "0";
      return;
    }

    let raf = 0;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        observer.disconnect();

        const duration = 1400;
        const start = performance.now();

        const tick = (now: number) => {
          const progress = Math.min((now - start) / duration, 1);
          const eased = 1 - Math.pow(1 - progress, 3);
          el.textContent = String(Math.round(value * eased));
          if (progress < 1) {
            raf = requestAnimationFrame(tick);
          }
        };

        raf = requestAnimationFrame(tick);
      },
      { threshold: 0.35 },
    );

    observer.observe(el);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(raf);
    };
  }, [isNumeric, value]);

  return (
    <div className="counter-box style1 wow fadeInUp" data-wow-delay={delay}>
      <span className="vv-stat-badge">{badge}</span>
      <div className="counter">
        {isNumeric ? (
          <span ref={numberRef} className="counter-number">
            {value}
          </span>
        ) : (
          <span className="counter-number vv-stat-text">{value}</span>
        )}
        {unit && <span className="vv-stat-unit">{unit}</span>}
      </div>
      <p className="text">{label}</p>
    </div>
  );
}

export default function Counter() {
  return (
    <div className="counter-section fix">
      <div className="counter-container-wrapper style1">
        <div className="container">
          <div className="counter-wrapper style1">
            {/* Layered bottom wave curves (theme-aware fills) */}
            <svg
              className="vv-counter-wave"
              viewBox="0 0 1440 320"
              preserveAspectRatio="none"
              aria-hidden="true"
            >
              <path
                className="wave-a"
                d="M0,180 C240,90 480,270 720,170 C960,70 1200,260 1440,150 L1440,320 L0,320 Z"
              />
              <path
                className="wave-b"
                d="M0,230 C260,150 520,300 800,220 C1080,140 1260,290 1440,220 L1440,320 L0,320 Z"
              />
            </svg>

            <div className="vv-stats-grid">
              {counterStats.map((stat) => (
                <CounterItem key={stat.badge} {...stat} />
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
