"use client";

import { useState } from "react";
import { techItems, techTabs } from "@/data/content";

type TechTab = "frontend" | "backend";

export default function Technology() {
  const [active, setActive] = useState<TechTab>("backend");

  return (
    <section className="used-technology-section section-padding fix pt-0">
      <div className="container">
        <div className="section-title style-4 mxw-670 mx-auto text-center">
          <h2 className="title">Technologies Behind Our Solutions.</h2>
        </div>

        {/* Segmented pill control (replaces the old nav-link tabs) */}
        <div className="vv-tech-tabs wow fadeInUp" role="tablist">
          {techTabs.map((tab) => (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={active === tab.id}
              className={`vv-tech-tab ${active === tab.id ? "is-active" : ""}`}
              onClick={() => setActive(tab.id)}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Theme-aware container card */}
        <div className="vv-tech-panel wow fadeInUp" data-wow-delay=".15s">
          {techTabs.map((tab) => (
            <div
              key={tab.id}
              id={tab.id === "frontend" ? "End" : "Back"}
              className={`vv-tech-pane ${active === tab.id ? "is-active" : ""}`}
            >
              <div className="vv-tech-grid">
                {techItems.map((item) => (
                  <div key={item.title} className="vv-tech-tile">
                    <div className="vv-tech-logo">
                      <img src={item.img} alt={item.title} />
                    </div>
                    <span className="vv-tech-label">{item.title}</span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
