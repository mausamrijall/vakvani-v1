"use client";

import { useEffect, useState } from "react";

const LOADING_LETTERS = [
  { label: "N", text: "N" },
  { label: "E", text: "i" },
  { label: "O", text: "O" },
  { label: "T", text: "T" },
  { label: "E", text: "E" },
  { label: "C", text: "C" },
  { label: "H", text: "H" },
];

export default function Preloader() {
  const [hide, setHide] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setHide(true), 1100);
    return () => clearTimeout(timer);
  }, []);

  if (hide) return null;

  return (
    <div id="preloader" className="preloader">
      <div className="animation-preloader">
        <div className="spinner" />
        <div className="txt-loading">
          {LOADING_LETTERS.map((letter, index) => (
            <span
              key={`${letter.label}-${index}`}
              data-text-preloader={letter.text}
              className="letters-loading"
            >
              {letter.text}
            </span>
          ))}
        </div>
        <p className="text-center">Loading</p>
      </div>
      <div className="loader">
        <div className="row">
          <div className="col-3 loader-section section-left">
            <div className="bg" />
          </div>
          <div className="col-3 loader-section section-left">
            <div className="bg" />
          </div>
          <div className="col-3 loader-section section-right">
            <div className="bg" />
          </div>
          <div className="col-3 loader-section section-right">
            <div className="bg" />
          </div>
        </div>
      </div>
    </div>
  );
}
