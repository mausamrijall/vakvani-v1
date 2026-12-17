"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import Offcanvas from "./Offcanvas";
import SearchPopup from "./SearchPopup";
import ThemeToggle from "./ThemeToggle";
import { BRAND, homeDemo, navLinks } from "@/data/content";

const SECTION_IDS = ["about", "pricing", "testimonial", "blog"];

export default function Header() {
  const [sticky, setSticky] = useState(false);
  const [active, setActive] = useState("/");
  const [offOpen, setOffOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);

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

  return (
    <>
      <header className={`vv-header ${sticky ? "is-sticky" : ""}`}>
        <div className="vv-header__inner">
          {/* Brand */}
          <Link href="/" className="vv-brand" aria-label={`${BRAND} home`}>
            <span className="vv-brand__mark">
              <i className="fa-solid fa-bolt" />
            </span>
            <span className="vv-brand__name">{BRAND}</span>
          </Link>

          {/* Center pill nav */}
          <nav className="vv-nav" aria-label="Primary">
            <div className="vv-nav-home">
              <a
                href="#"
                className={isNavActive("/") ? "active" : ""}
                onClick={(e) => e.preventDefault()}
                aria-current={isNavActive("/") ? "page" : undefined}
              >
                Home
                <i className="fa-solid fa-angle-down" style={{ fontSize: 11 }} />
              </a>
              <div className="vv-mega">
                <div className="vv-mega__grid">
                  {homeDemo.map((demo) => (
                    <a key={demo.title} href={demo.one} className="vv-mega__card">
                      <img src={demo.img} alt={demo.title} />
                      <span>{demo.title}</span>
                    </a>
                  ))}
                </div>
              </div>
            </div>

            {navLinks.map((item) => (
              <a
                key={item.label}
                href={item.href}
                className={isNavActive(item.href) ? "active" : ""}
                aria-current={isNavActive(item.href) ? "page" : undefined}
              >
                {item.label}
              </a>
            ))}
          </nav>

          {/* Right actions */}
          <div className="vv-actions">
            <button
              type="button"
              className="vv-search"
              aria-label="Search"
              onClick={() => setSearchOpen(true)}
            >
              <i className="fal fa-search" />
            </button>

            <ThemeToggle />

            <a href="#" className="vv-secondary">
              Log in
            </a>

            <a href="#" className="vv-primary">
              <span className="vv-primary__full">Get Started Free</span>
              <span className="vv-primary__short">Get Started</span>
              <i className="fa-solid fa-arrow-right-long" />
            </a>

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
      <SearchPopup open={searchOpen} onClose={() => setSearchOpen(false)} />
    </>
  );
}
