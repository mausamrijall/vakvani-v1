"use client";

import { useEffect, useState } from "react";
import { BRAND, BRAND_TAGLINE } from "@/data/content";

export default function Preloader() {
  const [hide, setHide] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setHide(true), 1100);
    return () => clearTimeout(timer);
  }, []);

  if (hide) return null;

  return (
    <div id="preloader" className="preloader vv-preloader" role="status" aria-label={`Loading ${BRAND}`}>
      <div className="vv-preloader__card">
        <div className="vv-preloader__ring-wrap">
          <div className="vv-preloader__ring" aria-hidden="true" />
          <div className="vv-preloader__logo-badge">
            <img
              src="/assets/aistudio/Gemini_Generated_Image_9fld2s9fld2s9fld_dfbb5160.jpeg"
              alt={`${BRAND} logo`}
              className="vv-preloader__logo"
            />
          </div>
        </div>

        <div className="vv-preloader__brand">{BRAND}</div>
        <p className="vv-preloader__sub">{BRAND_TAGLINE}</p>
        <div className="vv-preloader__bar" aria-hidden="true">
          <span className="vv-preloader__bar-fill" />
        </div>
      </div>
    </div>
  );
}
