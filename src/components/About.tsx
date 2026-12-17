import { aboutFeatures } from "@/data/content";
import { previewScreens } from "@/data/previewScreens";
import AtomicGlobe from "./AtomicGlobe";
import PhoneFrame from "./ui/PhoneFrame";

const aboutScreen = previewScreens.find((s) => s.id === "homeMomentum") ?? previewScreens[0];

const hexIcon = (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="17"
    height="20"
    viewBox="0 0 17 20"
    fill="none"
    aria-hidden="true"
  >
    <path
      d="M6.47192 1.19299C7.72371 0.456638 9.27628 0.456638 10.5281 1.19299L15.0281 3.84005C16.2498 4.55873 17 5.87033 17 7.28778V12.7122C17 14.1297 16.2498 15.4413 15.0281 16.16L10.5281 18.807C9.27628 19.5434 7.72372 19.5434 6.47192 18.807L1.97192 16.16C0.750165 15.4413 0 14.1297 0 12.7122V7.28778C0 5.87033 0.750165 4.55873 1.97192 3.84005L6.47192 1.19299Z"
      fill="#7444FD"
    />
    <circle cx="8.5" cy="10.5" r="3.5" fill="white" />
  </svg>
);

export default function About() {
  return (
    <section className="about-section-3 fix section-padding" id="about">
      <div className="about-shape">
        <AtomicGlobe />
      </div>
      <div className="container">
        <div className="about-wrapper-3">
          <div className="row g-4 align-items-stretch">
            <div className="col-lg-6">
              <div className="about-image">
                <div className="about-screen">
                  <div className="about-screen-phone">
                    <PhoneFrame screen={aboutScreen.id} />
                  </div>
                  <div className="about-screen-detail">
                    <span className="vv-preview__kicker">
                      01 · {aboutScreen.kicker}
                    </span>
                    <h3 className="vv-preview__title">{aboutScreen.headline}</h3>
                    <p className="vv-preview__detail">{aboutScreen.detail}</p>
                    <ul className="vv-preview__features">
                      {aboutScreen.features.map((feature) => (
                        <li key={feature}>
                          <i className="fa-solid fa-circle-check" />
                          <span>{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </div>
            <div className="col-lg-6">
              <div className="about-content">
                <div className="section-title">
                  <div className="subtitle wow fadeInUp" data-wow-delay=".2s">
                    Our Features{" "}
                    <img src="/assets/images/icon/fireIcon.svg" alt="icon" />
                  </div>
                  <h2 className="title wow fadeInUp" data-wow-delay=".4s">
                    One app to learn languages out loud.
                  </h2>
                  <p className="wow fadeInUp" data-wow-delay=".6s">
                    Every feature — voice coaching, scripts, translation, games,
                    and exams — works together in a single practice loop built
                    for real conversations.
                  </p>
                </div>
                <ul className="wow fadeInUp" data-wow-delay=".3s">
                  {aboutFeatures.map((item) => (
                    <li key={item.title}>
                      {hexIcon}
                      <div>
                        <b>{item.title}</b> <span>{item.desc}</span>
                      </div>
                    </li>
                  ))}
                </ul>
                <a
                  className="theme-btn style2 wow fadeInUp"
                  data-wow-delay=".4s"
                  href="#features"
                >
                  Learn More <i className="fa-regular fa-arrow-right-long" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
