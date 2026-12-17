"use client";

import { useState } from "react";
import PhoneFrame from "./ui/PhoneFrame";
import { previewScreens } from "@/data/previewScreens";

export default function PreviewScreens() {
  const [activeId, setActiveId] = useState(previewScreens[0].id);
  const current = previewScreens.find((s) => s.id === activeId) ?? previewScreens[0];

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
            {previewScreens.map((s, i) => (
              <button
                key={s.id}
                type="button"
                className={`vv-preview__item ${s.id === current.id ? "is-active" : ""}`}
                onClick={() => setActiveId(s.id)}
                aria-pressed={s.id === current.id}
              >
                <span className="vv-preview__kicker">
                  {String(i + 1).padStart(2, "0")} · {s.kicker}
                </span>
                <span className="vv-preview__title">{s.headline}</span>
                <span className="vv-preview__detail">{s.detail}</span>
              </button>
            ))}
          </div>

          <div className="vv-preview__stage">
            <div className="vv-preview__card">
              <PhoneFrame screen={current.id} />
            </div>
          </div>
        </div>

        <div className="vv-preview__panel wow fadeInUp" data-wow-delay=".2s">
          <div className="vv-preview__panel-head">
            <span className="vv-preview__kicker">{current.kicker}</span>
            <h3 className="vv-preview__title">{current.headline}</h3>
            <p className="vv-preview__detail">{current.detail}</p>
          </div>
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
    </section>
  );
}
