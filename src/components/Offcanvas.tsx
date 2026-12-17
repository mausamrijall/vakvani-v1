"use client";

import Link from "next/link";
import { BRAND, navLinks } from "@/data/content";

interface OffcanvasProps {
  open: boolean;
  onClose: () => void;
}

const contactItems = [
  { icon: "fal fa-map-marker-alt", label: "Main Street, Melbourne, Australia", href: "#" },
  { icon: "fal fa-envelope", label: "info@example.com", href: "mailto:info@example.com" },
  { icon: "fal fa-clock", label: "Mod-friday, 09am -05pm", href: "#" },
  { icon: "far fa-phone", label: "+11002345909", href: "tel:+11002345909" },
];

const socials = [
  { icon: "fab fa-facebook-f", label: "Facebook" },
  { icon: "fab fa-twitter", label: "Twitter" },
  { icon: "fab fa-youtube", label: "YouTube" },
  { icon: "fab fa-linkedin-in", label: "LinkedIn" },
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
            <span className="vv-brand__mark">
              <i className="fa-solid fa-bolt" />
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
          Nullam dignissim, ante scelerisque the is euismod fermentum odio sem
          semper the is erat, a feugiat leo urna eget eros.
        </p>

        <ul className="vv-drawer__nav">
          <li>
            <Link href="/" onClick={onClose}>
              Home
              <i className="fa-solid fa-angle-right" style={{ fontSize: 12 }} />
            </Link>
          </li>
          {navLinks.map((item) => (
            <li key={item.label}>
              <a href={item.href} onClick={onClose}>
                {item.label}
                <i className="fa-solid fa-angle-right" style={{ fontSize: 12 }} />
              </a>
            </li>
          ))}
        </ul>

        <div className="vv-drawer__contact">
          <h4>Contact Info</h4>
          {contactItems.map((item) => (
            <div key={item.label} className="vv-drawer__contact-item">
              <i className={item.icon} />
              <a href={item.href}>{item.label}</a>
            </div>
          ))}
        </div>

        <a href="#" className="theme-btn vv-drawer__cta">
          <span>
            Get A Quote<i className="fa-solid fa-arrow-right-long" />
          </span>
        </a>

        <div className="vv-drawer__socials">
          {socials.map((s) => (
            <a key={s.label} href="#" aria-label={s.label}>
              <i className={s.icon} />
            </a>
          ))}
        </div>
      </aside>
    </>
  );
}
