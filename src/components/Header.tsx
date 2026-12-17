"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import Offcanvas from "./Offcanvas";
import ThemeToggle from "./ThemeToggle";
import { BRAND, navLinks } from "@/data/content";

const SECTION_IDS = ["features", "pricing", "screens", "company", "contact"];

export default function Header() {
  const [sticky, setSticky] = useState(false);
  const [active, setActive] = useState("/");
  const [offOpen, setOffOpen] = useState(false);

  useEffect(() => {
    let raf = 0;

    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        setSticky(window.scrollY > 40);

        const y = window.scrollY + 180;
        let current = "/";
        for (const id of SECTION_IDS) {
          const el = document.getElementById(id);
          if (el && el.offsetTop <= y) current = `#${id}`;
        }
        setActive(current);
      });
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  const isNavActive = (href: string) =>
    href === active || (href === "/" && active === "/");

  const scrollToSection = (
    event: React.MouseEvent<HTMLAnchorElement>,
    targetId: string,
  ) => {
    const el = document.getElementById(targetId);
    if (!el) return;
    event.preventDefault();
    el.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  };

  return (
    <>
      <header className={`vv-header ${sticky ? "is-sticky" : ""}`}>
        <div className="vv-header__inner">
          {/* Brand */}
          <Link href="/" className="vv-brand" aria-label={`${BRAND} home`}>
            <span className="vv-brand__mark vv-brand__mark--logo">
              <img
                src="/assets/aistudio/Gemini_Generated_Image_9fld2s9fld2s9fld_dfbb5160.jpeg"
                alt={`${BRAND} logo`}
                className="vv-brand__logo"
              />
            </span>
            <span className="vv-brand__name">{BRAND}</span>
          </Link>

          {/* Center pill nav */}
          <nav className="vv-nav" aria-label="Primary">
            <Link
              href="/#hero"
              className={isNavActive("/") ? "active" : ""}
              onClick={(e) => scrollToSection(e, "hero")}
              aria-current={isNavActive("/") ? "page" : undefined}
            >
              Home
            </Link>

            {navLinks.map((item) => (
              <Link
                key={item.label}
                href={`/${item.href}`}
                className={isNavActive(item.href) ? "active" : ""}
                onClick={(e) => scrollToSection(e, item.href.slice(1))}
                aria-current={isNavActive(item.href) ? "page" : undefined}
              >
                {item.label}
              </Link>
            ))}
          </nav>

          {/* Right actions */}
          <div className="vv-actions">
            <ThemeToggle />

            <Link
              href="/#pricing"
              className="vv-primary"
              onClick={(e) => scrollToSection(e, "pricing")}
            >
              <span className="vv-primary__full">Get Started Free</span>
              <span className="vv-primary__short">Get Started</span>
              <i className="fa-solid fa-arrow-right-long" />
            </Link>

            <button
              type="button"
              className="vv-burger"
              aria-label="Open menu"
              onClick={() => setOffOpen(true)}
            >
              <i className="fas fa-bars" />
            </button>
          </div>
        </div>
      </header>

      <Offcanvas open={offOpen} onClose={() => setOffOpen(false)} />
    </>
  );
}
