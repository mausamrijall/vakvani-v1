"use client";

import { useCallback, useRef, useState } from "react";
import PhoneFrame from "./ui/PhoneFrame";

export default function Hero() {
  const stageRef = useRef<HTMLDivElement>(null);
  const dragStartRef = useRef<{ x: number; y: number; baseX: number; baseY: number } | null>(null);
  const offsetRef = useRef({ x: 0, y: 0 });
  const [dragging, setDragging] = useState(false);

  const handlePointerMove = useCallback((e: React.PointerEvent<HTMLElement>) => {
    const el = stageRef.current;
    if (!el) return;

    if (dragStartRef.current) {
      const dx = dragStartRef.current.baseX + (e.clientX - dragStartRef.current.x);
      const dy = dragStartRef.current.baseY + (e.clientY - dragStartRef.current.y);
      const clampedX = Math.max(-140, Math.min(140, dx));
      const clampedY = Math.max(-70, Math.min(70, dy));
      offsetRef.current = { x: clampedX, y: clampedY };
      el.style.setProperty("--dx", `${clampedX}px`);
      el.style.setProperty("--dy", `${clampedY}px`);
      return;
    }

    const rect = el.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    const nx = Math.max(-1, Math.min(1, ((e.clientX - rect.left) / rect.width - 0.5) * 2));
    const ny = Math.max(-1, Math.min(1, ((e.clientY - rect.top) / rect.height - 0.5) * 2));

    el.style.setProperty("--mx", nx.toFixed(3));
    el.style.setProperty("--my", ny.toFixed(3));
  }, []);

  const handleSectionLeave = useCallback(() => {
    const el = stageRef.current;
    if (!el || dragStartRef.current) return;
    el.style.setProperty("--mx", "0");
    el.style.setProperty("--my", "0");
  }, []);

  const handleStagePointerDown = useCallback((e: React.PointerEvent<HTMLDivElement>) => {
    if (e.button !== 0) return;
    e.currentTarget.setPointerCapture(e.pointerId);
    dragStartRef.current = {
      x: e.clientX,
      y: e.clientY,
      baseX: offsetRef.current.x,
      baseY: offsetRef.current.y,
    };
    setDragging(true);
  }, []);

  const handleStagePointerUp = useCallback((e: React.PointerEvent<HTMLDivElement>) => {
    if (!dragStartRef.current) return;
    if (e.currentTarget.hasPointerCapture(e.pointerId)) {
      e.currentTarget.releasePointerCapture(e.pointerId);
    }
    dragStartRef.current = null;
    setDragging(false);
  }, []);

  const handleDoubleClick = useCallback(() => {
    const el = stageRef.current;
    if (!el) return;
    offsetRef.current = { x: 0, y: 0 };
    el.style.setProperty("--dx", "0px");
    el.style.setProperty("--dy", "0px");
  }, []);

  return (
    <section
      className="hero-section hero-3 bg-cover"
      style={{ backgroundImage: "url('/assets/images/hero/hero-bg.jpg')" }}
      onPointerMove={handlePointerMove}
      onPointerLeave={handleSectionLeave}
    >
      <div className="container-fluid">
        <div className="row g-4 align-items-center">
          <div className="col-xxl-7 col-xl-6">
            <div className="hero-content">
              <h6 className="wow fadeInUp">AI Voice Coach & Multi-Language Learning</h6>
              <h1 className="wow fadeInUp" data-wow-delay=".3s">
                Learn languages by{" "}
                <span>speaking them.</span>
              </h1>
              <p className="wow fadeInUp" data-wow-delay=".5s">
                Vak Vāṇī combines a live AI voice coach, script mastery, voice
                translation, and exam prep — across Nepali, Japanese, Spanish,
                Korean, Arabic, French, Hindi & English.
              </p>
              <div className="btn-wrapper style1 wow fadeInUp" data-wow-delay=".6s">
                <a className="theme-btn" href="#">
                  Get Started Now
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="16"
                    height="16"
                    viewBox="0 0 16 16"
                    fill="none"
                  >
                    <g clipPath="url(#clip0_11_22)">
                      <path
                        d="M11.6118 3.61182L10.8991 4.32454L14.0706 7.49603H0V8.50398H14.0706L10.8991 11.6754L11.6118 12.3882L16 7.99997L11.6118 3.61182Z"
                        fill="white"
                      />
                    </g>
                    <defs>
                      <clipPath id="clip0_11_22">
                        <rect width="16" height="16" fill="white" />
                      </clipPath>
                    </defs>
                  </svg>
                </a>
                <a className="theme-btn style2 wow fadeInUp" data-wow-delay=".2s" href="#">
                  Download App <i className="fa-brands fa-android" />
                </a>
              </div>
            </div>
          </div>
          <div className="col-xxl-5 col-xl-6 wow fadeInUp" data-wow-delay=".3s">
            <div
              ref={stageRef}
              className={`hero-image ${dragging ? "is-dragging" : ""}`}
              onPointerDown={handleStagePointerDown}
              onPointerUp={handleStagePointerUp}
              onPointerCancel={handleStagePointerUp}
              onDoubleClick={handleDoubleClick}
              title="Move cursor to tilt or drag to reposition (double-click to reset)"
            >
              <div className="hero-phone-primary">
                <PhoneFrame screen="aiCoach" />
              </div>
              <div className="hero-phone-secondary">
                <PhoneFrame screen="homeMomentum" compact />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
