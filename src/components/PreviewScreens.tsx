"use client";

import { useState } from "react";
import PhoneFrame from "./ui/PhoneFrame";
import { previewScreens } from "@/data/previewScreens";

export default function PreviewScreens() {
  const [activeId, setActiveId] = useState(previewScreens[0].id);
  const activeIndex = Math.max(
    0,
    previewScreens.findIndex((s) => s.id === activeId),
  );
  const current = previewScreens[activeIndex] ?? previewScreens[0];

  const goStep = (delta: number) => {
    const nextIndex =
      (activeIndex + delta + previewScreens.length) % previewScreens.length;
    setActiveId(previewScreens[nextIndex].id);
  };

  return (
    <section className="preview-screens-section section-padding fix pt-0" id="screens">
      <div className="container">
        <div className="section-title text-center mxw-685 mx-auto mb-60">
          <div className="subtitle wow fadeInUp" data-wow-delay=".2s">
            Preview Screens{" "}
            <img src="/assets/images/icon/fireIcon.svg" alt="icon" />
          </div>
          <h2 className="title wow fadeInUp" data-wow-delay=".4s">
            A look inside Vak Vāṇī.
          </h2>
        </div>

        <div className="vv-preview">
          <div className="vv-preview__list wow fadeInUp" data-wow-delay=".3s">
            {previewScreens.map((s, i) => {
              const isActive = s.id === current.id;
              return (
                <button
                  key={s.id}
                  type="button"
                  className={`vv-preview__item ${isActive ? "is-active" : ""}`}
                  onClick={() => setActiveId(s.id)}
                  aria-pressed={isActive}
                >
                  <div className="vv-preview__item-top">
                    <span className="vv-preview__kicker">
                      {String(i + 1).padStart(2, "0")} · {s.kicker}
                    </span>
                    <span className="vv-preview__arrow" aria-hidden="true">
                      <i className="fa-solid fa-arrow-right" />
                    </span>
                  </div>
                  <span className="vv-preview__title">{s.headline}</span>
                  <span className="vv-preview__detail">{s.detail}</span>
                </button>
              );
            })}
          </div>

          <div className="vv-preview__stage">
            <div className="vv-preview__card">
              <div className="vv-preview__phone-wrap">
                <div key={current.id} className="vv-preview__phone-anim">
                  <PhoneFrame screen={current.id} />
                </div>
              </div>

              <div className="vv-preview__info">
                <div className="vv-preview__info-bar">
                  <span className="vv-preview__counter">
                    {String(activeIndex + 1).padStart(2, "0")} /{" "}
                    {String(previewScreens.length).padStart(2, "0")} ·{" "}
                    {current.tab}
                  </span>
                  <div className="vv-preview__nav">
                    <button
                      type="button"
                      className="vv-preview__nav-btn"
                      onClick={() => goStep(-1)}
                      aria-label="Previous screen"
                    >
                      <i className="fa-solid fa-chevron-left" />
                    </button>
                    <button
                      type="button"
                      className="vv-preview__nav-btn"
                      onClick={() => goStep(1)}
                      aria-label="Next screen"
                    >
                      <i className="fa-solid fa-chevron-right" />
                    </button>
                  </div>
                </div>

                <div key={`${current.id}-info`} className="vv-preview__info-body">
                  <span className="vv-preview__kicker">{current.kicker}</span>
                  <h3 className="vv-preview__info-title">{current.headline}</h3>
                  <p className="vv-preview__detail">{current.detail}</p>
                  <ul className="vv-preview__features">
                    {current.features.map((feature) => (
                      <li key={feature}>
                        <i className="fa-solid fa-circle-check" />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
