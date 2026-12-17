"use client";

import { useState } from "react";
import { pricingPlans, pricingPeriods } from "@/data/content";
import CheckIcon from "./ui/CheckIcon";

type Period = "monthly" | "yearly";

export default function Pricing() {
  const [period, setPeriod] = useState<Period>("monthly");

  return (
    <section
      className="pricing-section-3 section-padding fix"
      style={{ backgroundImage: "url('/assets/images/pricing-bg.jpg')" }}
      id="pricing"
    >
      <div className="container">
        <div className="section-title text-center mxw-685 mx-auto">
          <div className="subtitle wow fadeInUp">
            Our Pricing <img src="/assets/images/icon/fireIcon.svg" alt="icon" />
          </div>
          <h2 className="title wow fadeInUp" data-wow-delay=".3s">
            Choose The Plans That Suits You!
          </h2>
          <p className="text wow fadeInUp" data-wow-delay=".5s">
            There are many variations of passages of Lorem Ipsum available, but
            the majority have suffered alteration in some form
          </p>
        </div>

        <div className="pricing-wrapper style1">
          <div className="tab-section d-flex justify-content-center align-items-center">
            <ul className="nav nav-pills mb-3" id="pills-tab" role="tablist">
              {pricingPeriods.map((p) => (
                <li key={p.id} className="nav-item" role="presentation">
                  <button
                    className={`nav-link ${period === p.id ? "active" : ""}`}
                    id={`pills-${p.id}-tab`}
                    type="button"
                    role="tab"
                    aria-selected={period === p.id}
                    onClick={() => setPeriod(p.id)}
                  >
                    {p.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div className="tab-content" id="pills-tabContent">
            {pricingPeriods.map((p) => (
              <div
                key={p.id}
                className={`tab-pane fade ${period === p.id ? "active show" : ""}`}
                id={`pills-${p.id}`}
                role="tabpanel"
                aria-labelledby={`pills-${p.id}-tab`}
              >
                <div className="row gy-5">
                  {pricingPlans.map((plan) => (
                    <div key={plan.name} className="col-xl-4 col-md-6">
                      <div className="pricing-card style1">
                        <div className="pricing-card-header">
                          <h6>{plan.name}</h6>
                          <div className="price-wrapper">
                            <span className="price">
                              {p.id === "monthly" ? plan.monthly : plan.yearly}
                            </span>
                            <span className="text">
                              {" "}
                              / {p.id === "monthly" ? "Per Month" : "Per Year"}
                            </span>
                          </div>
                          <p className="text">{plan.description}</p>
                        </div>
                        <div className="pricing-card-body">
                          <ul className="checklist">
                            {plan.features.map((feature) => (
                              <li key={feature.text}>
                                <CheckIcon tone={feature.tone} /> {feature.text}
                              </li>
                            ))}
                          </ul>
                        </div>
                        <a
                          className={`theme-btn ${plan.buttonClass}`}
                          href="#"
                        >
                          {" "}
                          Get You Free plan{" "}
                        </a>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
