import { whatWeDoItems } from "@/data/content";
import PhoneFrame from "./ui/PhoneFrame";

const hexIcon = (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="26"
    height="30"
    viewBox="0 0 26 30"
    fill="none"
    aria-hidden="true"
  >
    <path
      d="M10.7219 1.19299C11.9737 0.456639 13.5263 0.456638 14.7781 1.19299L23.5281 6.34005C24.7498 7.05873 25.5 8.37033 25.5 9.78778V20.2122C25.5 21.6297 24.7498 22.9413 23.5281 23.66L14.7781 28.807C13.5263 29.5434 11.9737 29.5434 10.7219 28.807L1.97192 23.66C0.750167 22.9413 0 21.6297 0 20.2122V9.78778C0 8.37033 0.750165 7.05873 1.97192 6.34005L10.7219 1.19299Z"
      fill="#7444FD"
    />
    <circle cx="13" cy="15" r="5" fill="white" />
  </svg>
);

export default function WhatWeDo() {
  return (
    <section className="what-we-do-section fix section-padding">
      <div className="container mxw-1450">
        <div className="what-we-wrapper">
          <div className="row g-4">
            <div className="col-lg-6 wow fadeInUp" data-wow-delay=".3s">
              <div className="thumb" style={{ display: "flex", justifyContent: "center" }}>
                <PhoneFrame screen="byokSettings" />
              </div>
            </div>
            <div className="col-lg-6">
              <div className="what-we-content">
                <div className="section-title">
                  <div className="subtitle wow fadeInUp" data-wow-delay=".2s">
                    What We Do{" "}
                    <img src="/assets/images/icon/fireIcon.svg" alt="icon" />
                  </div>
                  <h2 className="title wow fadeInUp" data-wow-delay=".4s">
                    Everything you need to master a language.
                  </h2>
                  <p className="wow fadeInUp" data-wow-delay=".6s">
                    From your first phrase to exam day — voice, script, live
                    classes, and mock tests are all in one place.
                  </p>
                </div>
                <div className="list-items-area">
                  {whatWeDoItems.map((item, index) => (
                    <div
                      key={item.title + index}
                      className="list-items wow fadeInUp"
                      data-wow-delay={index === 0 ? ".3s" : ".5s"}
                    >
                      <div className="icon">{hexIcon}</div>
                      <div className="content">
                        <h3>{item.title}</h3>
                        <p>{item.text}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
