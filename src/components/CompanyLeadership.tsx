/**
 * Single source of truth for Vakhvani product links, Founder & Lead Developer,
 * and operating company (C.T. Tech Nepal).
 */
export const COMPANY_CONFIG = {
  section: {
    eyebrow: "Founder, Engineering & Company",
    title: "Built by C.T. Tech Nepal for real-world language mastery.",
    summary:
      "Vakhvani (Vak Vāṇī) is built and operated by C.T. Tech Nepal in Kathmandu, Nepal—combining full-stack engineering, security-first BYOK architecture, and interactive AI voice coaching.",
  },
  product: {
    badge: "Product",
    markIcon: "fa-solid fa-bolt",
    name: "Vakhvani (Vak Vāṇī)",
    subtitle: "AI Voice, Script & Exam Mastery",
    bio: "Multi-language learning platform pairing a low-latency AI voice coach, AI Reviewer, interactive word & script games, and structured courses on web and mobile.",
    focusAreas: ["AI Voice Coach", "BYOK & Credits", "Courses & Games"],
    email: "hello@vakhvani.com",
    socials: [
      // Placeholder URLs — paste Vakhvani's final public social handles below:
      {
        id: "tiktok",
        label: "TikTok",
        href: "https://www.tiktok.com/@vakvani", // 1) Vakhvani TikTok handle placeholder
        icon: "fa-brands fa-tiktok",
      },
      {
        id: "youtube",
        label: "YouTube",
        href: "https://youtu.be/kEXAUrGX78E",
        icon: "fa-brands fa-youtube",
      },
      {
        id: "instagram",
        label: "Instagram",
        href: "https://www.instagram.com/vak.vani", // 3) Vakhvani Instagram handle placeholder
        icon: "fa-brands fa-instagram",
      },
    ],
  },
  founder: {
    badge: "Founder & Lead Dev",
    initials: "MR",
    name: "Manish Rijal",
    role: "Founder & Lead Developer (Full-Stack & Security Engineer)",
    bio: "Architects and builds Vakhvani end to end—from TypeScript web and mobile experiences to security-hardened BYOK API routing, credit systems, and real-time voice coaching.",
    focusAreas: [
      "Full-Stack Engineering",
      "Security & BYOK",
      "AI Voice Systems",
    ],
    githubUrl: "https://github.com/mausamrijall",
    email: "hello@vakhvani.com",
  },
  company: {
    badge: "Operating Company",
    name: "C.T. Tech Nepal",
    location: "Kathmandu, Nepal",
    websiteUrl: "https://ctnepal.com.np",
    websiteDisplay: "ctnepal.com.np",
    email: "hello@vakhvani.com",
    stageLabel: "Kathmandu, Nepal",
    headline: "Built and operated by C.T. Tech Nepal",
    description:
      "Vakhvani is built and operated by C.T. Tech Nepal in Kathmandu, Nepal, giving startup reviewers, partners, and learners clear entity, location, and web verification.",
  },
} as const;

export default function CompanyLeadership() {
  const { section, product, founder, company } = COMPANY_CONFIG;

  return (
    <section
      id="company"
      className="vv-company-section section-padding fix"
      aria-labelledby="vv-company-heading"
    >
      <div className="container">
        {/* Section Header */}
        <div className="vv-company__header wow fadeInUp" data-wow-delay=".15s">
          <div className="vv-company__eyebrow">
            <i className="fa-solid fa-building" aria-hidden="true" />
            <span>{section.eyebrow}</span>
          </div>
          <h2 id="vv-company-heading" className="vv-company__title">
            {section.title}
          </h2>
          <p className="vv-company__summary">{section.summary}</p>
        </div>

        {/* 1. Product Block + 2. Founder & Lead Developer Block */}
        <div className="vv-company__grid">
          {/* Product Block — Vakhvani (Vak Vāṇī) */}
          <article className="vv-company-card wow fadeInUp" data-wow-delay=".2s">
            <div className="vv-company-card__top">
              <div className="vv-company-card__identity">
                <div className="vv-company-card__avatar vv-company-card__avatar--logo">
                  <img
                    src="/assets/aistudio/Gemini_Generated_Image_9fld2s9fld2s9fld_dfbb5160.jpeg"
                    alt={`${product.name} logo`}
                    className="vv-company-card__logo"
                  />
                </div>
                <div className="vv-company-card__titles">
                  <h3 className="vv-company-card__name">{product.name}</h3>
                  <p className="vv-company-card__role">{product.subtitle}</p>
                </div>
              </div>
              <span className="vv-company-card__badge">{product.badge}</span>
            </div>

            <p className="vv-company-card__bio">{product.bio}</p>

            <div className="vv-company-card__focus" aria-label="Product pillars">
              {product.focusAreas.map((area) => (
                <span key={area} className="vv-company-card__tag">
                  {area}
                </span>
              ))}
            </div>

            <div className="vv-company-card__links">
              {product.socials.map((social) => (
                <a
                  key={social.id}
                  href={social.href}
                  className="vv-company-link"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${product.name} on ${social.label}`}
                >
                  <i className={social.icon} aria-hidden="true" />
                  <span>{social.label}</span>
                </a>
              ))}
              <a
                href={`mailto:${product.email}`}
                className="vv-company-link"
                aria-label={`Email ${product.name} at ${product.email}`}
              >
                <i className="fa-solid fa-envelope" aria-hidden="true" />
                <span>{product.email}</span>
              </a>
            </div>
          </article>

          {/* Founder & Lead Developer Block */}
          <article
            className="vv-company-card wow fadeInUp"
            data-wow-delay=".32s"
          >
            <div className="vv-company-card__top">
              <div className="vv-company-card__identity">
                <div className="vv-company-card__avatar" aria-hidden="true">
                  <span>{founder.initials}</span>
                </div>
                <div className="vv-company-card__titles">
                  <h3 className="vv-company-card__name">{founder.name}</h3>
                  <p className="vv-company-card__role">{founder.role}</p>
                </div>
              </div>
              <span className="vv-company-card__badge">{founder.badge}</span>
            </div>

            <p className="vv-company-card__bio">{founder.bio}</p>

            <div className="vv-company-card__focus" aria-label="Core focus areas">
              {founder.focusAreas.map((area) => (
                <span key={area} className="vv-company-card__tag">
                  {area}
                </span>
              ))}
            </div>

            <div className="vv-company-card__links">
              <a
                href={founder.githubUrl}
                className="vv-company-link"
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${founder.name} on GitHub`}
              >
                <i className="fa-brands fa-github" aria-hidden="true" />
                <span>GitHub</span>
              </a>
              <a
                href={`mailto:${founder.email}`}
                className="vv-company-link"
                aria-label={`Email ${founder.name} at ${founder.email}`}
              >
                <i className="fa-solid fa-envelope" aria-hidden="true" />
                <span>{founder.email}</span>
              </a>
            </div>
          </article>
        </div>

        {/* 3. Company Block — C.T. Tech Nepal */}
        <div
          className="vv-company-overview wow fadeInUp"
          data-wow-delay=".38s"
        >
          <div className="vv-company-overview__head">
            <div className="vv-company-overview__brand">
              <span className="vv-company-overview__mark" aria-hidden="true">
                <i className="fa-solid fa-terminal" />
              </span>
              <div>
                <span className="vv-company-overview__kicker">
                  {company.badge} · {company.name}
                </span>
                <h3 className="vv-company-overview__title">
                  {company.headline}
                </h3>
              </div>
            </div>
            <a
              href={company.websiteUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="vv-company-link vv-company-overview__site-pill"
              aria-label={`Visit ${company.name} website at ${company.websiteDisplay}`}
            >
              <i className="fa-solid fa-globe" aria-hidden="true" />
              <span>{company.websiteDisplay}</span>
              <i
                className="fa-solid fa-arrow-up-right-from-square"
                aria-hidden="true"
              />
            </a>
          </div>

          <p className="vv-company-overview__desc">{company.description}</p>

          <div className="vv-company-meta">
            <div className="vv-company-meta__item">
              <div className="vv-company-meta__icon" aria-hidden="true">
                <i className="fa-solid fa-building" />
              </div>
              <div className="vv-company-meta__body">
                <span className="vv-company-meta__label">Company</span>
                <strong className="vv-company-meta__value">{company.name}</strong>
                <span className="vv-company-meta__detail">
                  Product Builder &amp; Operator
                </span>
              </div>
            </div>

            <div className="vv-company-meta__item">
              <div className="vv-company-meta__icon" aria-hidden="true">
                <i className="fa-solid fa-location-dot" />
              </div>
              <div className="vv-company-meta__body">
                <span className="vv-company-meta__label">Location</span>
                <strong className="vv-company-meta__value">
                  {company.location}
                </strong>
                <span className="vv-company-meta__detail">
                  Engineering &amp; Operations Base
                </span>
              </div>
            </div>

            <div className="vv-company-meta__item">
              <div className="vv-company-meta__icon" aria-hidden="true">
                <i className="fa-solid fa-globe" />
              </div>
              <div className="vv-company-meta__body">
                <span className="vv-company-meta__label">Official Website</span>
                <strong className="vv-company-meta__value">
                  <a
                    href={company.websiteUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="vv-company-meta__link"
                  >
                    {company.websiteDisplay}
                  </a>
                </strong>
                <span className="vv-company-meta__detail">
                  Entity &amp; Web Verification
                </span>
              </div>
            </div>

            <div className="vv-company-meta__item">
              <div className="vv-company-meta__icon" aria-hidden="true">
                <i className="fa-solid fa-envelope" />
              </div>
              <div className="vv-company-meta__body">
                <span className="vv-company-meta__label">Product Contact</span>
                <strong className="vv-company-meta__value">
                  <a
                    href={`mailto:${company.email}`}
                    className="vv-company-meta__link"
                  >
                    {company.email}
                  </a>
                </strong>
                <span className="vv-company-meta__detail">
                  Direct Founder &amp; Support Inbox
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
