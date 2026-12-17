"use client";

import { useState } from "react";
import { pricingTiers, pricingUsageNotes, type PricingTier } from "@/data/content";

export default function Pricing() {
  const [notesOpen, setNotesOpen] = useState(false);

  const handleCtaClick = (tier: PricingTier) => {
    if (tier.contactPreset && typeof window !== "undefined") {
      window.dispatchEvent(
        new CustomEvent("vv-contact-preset", {
          detail: tier.contactPreset,
        }),
      );
    }
  };

  return (
    <section
      className="pricing-section-3 vv-pricing-section section-padding fix"
      style={{ backgroundImage: "url('/assets/images/pricing-bg.jpg')" }}
      id="pricing"
    >
      <div className="container">
        <div className="vv-pricing__header wow fadeInUp" data-wow-delay=".15s">
          <div className="vv-pricing__pill">
            <i className="fa-solid fa-coins" aria-hidden="true" />
            <span>Pay-As-You-Go Credits • No Subscriptions Required</span>
          </div>
          <h2 className="vv-pricing__title">Simple, Credit-Based Pricing</h2>
          <p className="vv-pricing__subtitle">
            Start free with BYOK and built-in native voices, unlock hosted AI
            voice, games, and AI reviewers with prepaid email-linked credits
            starting at $5, or partner with us for agency &amp; consultancy
            solutions.
          </p>
        </div>

        <div className="vv-pricing__grid">
          {pricingTiers.map((tier, index) => {
            const isPopular = Boolean(tier.popular);
            return (
              <article
                key={tier.id}
                className={`vv-pricing-card ${isPopular ? "is-popular" : ""} wow fadeInUp`}
                data-wow-delay={`${0.18 + index * 0.1}s`}
              >
                {tier.badge && (
                  <div className="vv-pricing-card__badge">
                    <i className="fa-solid fa-star" aria-hidden="true" />
                    <span>{tier.badge}</span>
                  </div>
                )}

                <div className="vv-pricing-card__head">
                  <span className="vv-pricing-card__name">{tier.name}</span>
                  <div className="vv-pricing-card__price-row">
                    <span className="vv-pricing-card__price">{tier.priceLabel}</span>
                    <span className="vv-pricing-card__sub">{tier.priceSubtext}</span>
                  </div>
                  <p className="vv-pricing-card__desc">{tier.description}</p>
                </div>

                {tier.creditStrip && (
                  <div className="vv-pricing-credit-strip">
                    <strong>{tier.creditStrip.highlight}</strong>
                    <span>{tier.creditStrip.detail}</span>
                  </div>
                )}

                <ul className="vv-pricing-card__list">
                  {tier.features.map((feature) => {
                    const key =
                      typeof feature === "string" ? feature : feature.strong;
                    return (
                      <li key={key}>
                        <span
                          className="vv-pricing-card__check"
                          aria-hidden="true"
                        >
                          <i className="fa-solid fa-check" />
                        </span>
                        <span>
                          {typeof feature === "string" ? (
                            feature
                          ) : (
                            <>
                              <strong>{feature.strong}</strong>
                              {feature.text}
                            </>
                          )}
                        </span>
                      </li>
                    );
                  })}
                </ul>

                {tier.exclusionNote && (
                  <div className="vv-pricing-card__note is-muted">
                    <i className="fa-solid fa-circle-minus" aria-hidden="true" />
                    <span>{tier.exclusionNote}</span>
                  </div>
                )}

                {tier.earlyAccessNote && (
                  <div className="vv-pricing-card__note is-accent">
                    <i className="fa-solid fa-bolt" aria-hidden="true" />
                    <span>{tier.earlyAccessNote}</span>
                  </div>
                )}

                <div className="vv-pricing-card__footer">
                  <a
                    href={tier.ctaHref}
                    onClick={() => handleCtaClick(tier)}
                    className={`vv-pricing-cta ${isPopular ? "is-primary" : "is-secondary"}`}
                  >
                    <span>{tier.ctaLabel}</span>
                    <i className="fa-solid fa-arrow-right" aria-hidden="true" />
                  </a>
                </div>
              </article>
            );
          })}
        </div>

        {/* Expandable Credit Transparency Footnote & Execution Rules */}
        <div className="vv-pricing-footnote wow fadeInUp" data-wow-delay=".42s">
          <button
            type="button"
            className="vv-pricing-footnote__toggle"
            aria-expanded={notesOpen}
            onClick={() => setNotesOpen((v) => !v)}
          >
            <span className="vv-pricing-footnote__label">
              <i className="fa-solid fa-circle-info" aria-hidden="true" />
              <span>
                Credit usage transparency &amp; execution rules — BYOK (0
                credits), hosted voice balance &amp; low-credit protection
              </span>
            </span>
            <i
              className={`fa-solid fa-chevron-down vv-pricing-footnote__chevron ${
                notesOpen ? "is-open" : ""
              }`}
              aria-hidden="true"
            />
          </button>

          {notesOpen && (
            <div className="vv-pricing-footnote__grid">
              {pricingUsageNotes.map((item) => (
                <div key={item.title} className="vv-pricing-footnote__item">
                  <strong>{item.title}</strong>
                  <p>
                    {item.prefix}
                    {item.highlight && <strong>{item.highlight}</strong>}
                    {item.detail}
                  </p>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
