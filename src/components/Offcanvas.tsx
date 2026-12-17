"use client";

import Link from "next/link";
import { COMPANY_CONFIG } from "@/components/CompanyLeadership";
import { BRAND, navLinks } from "@/data/content";

interface OffcanvasProps {
  open: boolean;
  onClose: () => void;
}

const contactItems = [
  {
    icon: "fal fa-map-marker-alt",
    label: `${COMPANY_CONFIG.company.name} · ${COMPANY_CONFIG.company.location}`,
    href: "/#company",
    external: false,
  },
  {
    icon: "fal fa-envelope",
    label: COMPANY_CONFIG.product.email,
    href: `mailto:${COMPANY_CONFIG.product.email}`,
    external: false,
  },
  {
    icon: "far fa-phone",
    label: "9761874119",
    href: "tel:+9779761874119",
    external: false,
  },
  {
    icon: "fal fa-globe",
    label: COMPANY_CONFIG.company.websiteDisplay,
    href: COMPANY_CONFIG.company.websiteUrl,
    external: true,
  },
];

export default function Offcanvas({ open, onClose }: OffcanvasProps) {
  return (
    <>
      <div
        className={`vv-drawer__overlay ${open ? "is-open" : ""}`}
        onClick={onClose}
      />
      <aside className={`vv-drawer ${open ? "is-open" : ""}`} aria-hidden={!open}>
        <div className="vv-drawer__top">
          <Link href="/" className="vv-brand" onClick={onClose}>
            <span className="vv-brand__mark vv-brand__mark--logo">
              <img
                src="/assets/aistudio/Gemini_Generated_Image_9fld2s9fld2s9fld_dfbb5160.jpeg"
                alt={`${BRAND} logo`}
                className="vv-brand__logo"
              />
            </span>
            <span className="vv-brand__name">{BRAND}</span>
          </Link>
          <button
            type="button"
            className="vv-drawer__close"
            onClick={onClose}
            aria-label="Close menu"
          >
            <i className="fas fa-times" />
          </button>
        </div>

        <p className="vv-drawer__desc">
          Master speaking, reading, listening, and writing in any language with
          an AI voice coach, word games, and structured courses.
        </p>

        <ul className="vv-drawer__nav">
          <li>
            <Link href="/#hero" onClick={onClose}>
              Home
              <i className="fa-solid fa-angle-right" style={{ fontSize: 12 }} />
            </Link>
          </li>
          {navLinks.map((item) => (
            <li key={item.label}>
              <Link href={`/${item.href}`} onClick={onClose}>
                {item.label}
                <i className="fa-solid fa-angle-right" style={{ fontSize: 12 }} />
              </Link>
            </li>
          ))}
        </ul>

        <div className="vv-drawer__contact">
          <h4>Contact Info</h4>
          {contactItems.map((item) => (
            <div key={item.label} className="vv-drawer__contact-item">
              <i className={item.icon} aria-hidden="true" />
              {item.external ? (
                <a
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={onClose}
                >
                  {item.label}
                </a>
              ) : item.href.startsWith("/") ? (
                <Link href={item.href} onClick={onClose}>
                  {item.label}
                </Link>
              ) : (
                <a href={item.href}>{item.label}</a>
              )}
            </div>
          ))}
        </div>

        <Link href="/#pricing" className="theme-btn vv-drawer__cta" onClick={onClose}>
          <span>
            Get Started Free<i className="fa-solid fa-arrow-right-long" />
          </span>
        </Link>

        <div className="vv-drawer__socials">
          {COMPANY_CONFIG.product.socials.map((s) => (
            <a
              key={s.id}
              href={s.href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${BRAND} on ${s.label}`}
            >
              <i className={s.icon} aria-hidden="true" />
            </a>
          ))}
        </div>
      </aside>
    </>
  );
}
