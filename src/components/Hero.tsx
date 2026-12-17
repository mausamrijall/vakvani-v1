"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import PhoneFrame from "./ui/PhoneFrame";

const HERO_DEMO_WATCH_URL = "https://www.youtube.com/watch?v=kEXAUrGX78E";
const HERO_DEMO_EMBED_URL =
  "https://www.youtube.com/embed/kEXAUrGX78E?autoplay=1&rel=0&modestbranding=1";

export default function Hero() {
  const stageRef = useRef<HTMLDivElement>(null);
  const dragStartRef = useRef<{ x: number; y: number; baseX: number; baseY: number } | null>(null);
  const offsetRef = useRef({ x: 0, y: 0 });
  const [dragging, setDragging] = useState(false);
  const [videoOpen, setVideoOpen] = useState(false);
  const [activeSkill, setActiveSkill] = useState(0);

  useEffect(() => {
    if (
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }
    const timer = window.setInterval(() => {
      setActiveSkill((prev) => (prev + 1) % 4);
    }, 2200);
    return () => window.clearInterval(timer);
  }, []);

  useEffect(() => {
    if (!videoOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setVideoOpen(false);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [videoOpen]);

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
      id="hero"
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
              <h1 className="wow fadeInUp vv-hero-h1" data-wow-delay=".3s">
                Master languages through{" "}
                <span className="vv-hero-skills">
                  <span
                    className={`vv-hero-skill ${activeSkill === 0 ? "is-active" : ""}`}
                    onMouseEnter={() => setActiveSkill(0)}
                  >
                    speaking
                  </span>
                  <span className="vv-hero-skill-sep">, </span>
                  <span
                    className={`vv-hero-skill ${activeSkill === 1 ? "is-active" : ""}`}
                    onMouseEnter={() => setActiveSkill(1)}
                  >
                    reading
                  </span>
                  <span className="vv-hero-skill-sep">, </span>
                  <span
                    className={`vv-hero-skill ${activeSkill === 2 ? "is-active" : ""}`}
                    onMouseEnter={() => setActiveSkill(2)}
                  >
                    listening
                  </span>
                  <span className="vv-hero-skill-sep"> &amp; </span>
                  <span
                    className={`vv-hero-skill ${activeSkill === 3 ? "is-active" : ""}`}
                    onMouseEnter={() => setActiveSkill(3)}
                  >
                    writing.
                  </span>
                </span>
              </h1>
              <p className="wow fadeInUp" data-wow-delay=".5s">
                Vak Vāṇī combines a live AI voice coach, script mastery, voice
                translation, and exam prep — across any language, including
                Nepali, Japanese, Spanish, Korean, Arabic & beyond.
              </p>
              <div className="btn-wrapper style1 wow fadeInUp" data-wow-delay=".6s">
                <a
                  className="theme-btn vv-hero-video-btn"
                  href={HERO_DEMO_WATCH_URL}
                  aria-label="Watch Vak Vāṇī product demo video"
                  onClick={(e) => {
                    e.preventDefault();
                    setVideoOpen(true);
                  }}
                >
                  <i
                    className="fa-solid fa-circle-play vv-hero-video-btn__icon"
                    aria-hidden="true"
                  />
                  <span>Watch Demo Video</span>
                </a>
                <a
                  className="theme-btn style2 wow fadeInUp"
                  data-wow-delay=".2s"
                  href="#contact"
                  onClick={(e) => {
                    e.preventDefault();
                    window.dispatchEvent(
                      new CustomEvent("vv-contact-preset", {
                        detail: {
                          contactType: "CASUAL_LEARNER",
                          subject: "Early Access / App Download Request",
                        },
                      }),
                    );
                    document.getElementById("contact")?.scrollIntoView({
                      behavior: "smooth",
                      block: "start",
                    });
                  }}
                >
                  Download App <i className="fa-brands fa-android" aria-hidden="true" />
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
      {videoOpen &&
        typeof document !== "undefined" &&
        createPortal(
          <div
            className="vv-video-modal"
            role="dialog"
            aria-modal="true"
            aria-label="Vak Vāṇī Demo Video"
            onClick={() => setVideoOpen(false)}
          >
            <div
              className="vv-video-modal__dialog"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="vv-video-modal__bar">
                <span className="vv-video-modal__title">
                  <i className="fa-brands fa-youtube" aria-hidden="true" />
                  <span>Vak Vāṇī — Product Demo</span>
                </span>
                <button
                  type="button"
                  className="vv-video-modal__close"
                  onClick={() => setVideoOpen(false)}
                  aria-label="Close video popup"
                >
                  <i className="fa-solid fa-xmark" aria-hidden="true" />
                </button>
              </div>
              <div className="vv-video-modal__frame">
                <iframe
                  src={HERO_DEMO_EMBED_URL}
                  title="Vak Vāṇī Product Demo"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                  referrerPolicy="strict-origin-when-cross-origin"
                  allowFullScreen
                />
              </div>
            </div>
          </div>,
          document.body,
        )}
    </section>
  );
}
