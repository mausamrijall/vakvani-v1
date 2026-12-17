"use client";

import { useState } from "react";
import {
  vakhvaniFeatureItems,
  vakhvaniFeatureTabs,
  type VakhvaniFeatureTabId,
} from "@/data/content";

export default function Technology() {
  const [active, setActive] = useState<VakhvaniFeatureTabId>("beginner");

  return (
    <section className="used-technology-section section-padding fix pt-0">
      <div className="container">
        <div className="section-title style-4 mxw-670 mx-auto text-center">
          <h2 className="title">Everything Inside Vak Vāṇī.</h2>
        </div>

        {/* Segmented pill control */}
        <div className="vv-tech-tabs-wrap wow fadeInUp">
          <div className="vv-tech-tabs" role="tablist" aria-label="Vak Vāṇī feature categories">
            {vakhvaniFeatureTabs.map((tab) => {
              const isSelected = active === tab.id;
              return (
                <button
                  key={tab.id}
                  id={`vv-tab-${tab.id}`}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  aria-controls={`vv-panel-${tab.id}`}
                  className={`vv-tech-tab ${isSelected ? "is-active" : ""}`}
                  onClick={() => setActive(tab.id)}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Theme-aware container card */}
        <div className="vv-tech-panel wow fadeInUp" data-wow-delay=".15s">
          {vakhvaniFeatureTabs.map((tab) => {
            const isSelected = active === tab.id;
            const cards = vakhvaniFeatureItems[tab.id];
            return (
              <div
                key={tab.id}
                id={`vv-panel-${tab.id}`}
                role="tabpanel"
                aria-labelledby={`vv-tab-${tab.id}`}
                className={`vv-tech-pane ${isSelected ? "is-active" : ""}`}
              >
                <div className="vv-tech-grid vv-feature-grid">
                  {cards.map((item) => (
                    <div key={item.title} className="vv-tech-tile vv-feature-card">
                      <div className="vv-feature-icon" aria-hidden="true">
                        <i className={item.icon} />
                      </div>
                      <span className="vv-tech-label">{item.title}</span>
                      <p className="vv-feature-desc">{item.description}</p>
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
