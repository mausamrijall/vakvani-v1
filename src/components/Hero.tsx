import PhoneFrame from "./ui/PhoneFrame";

export default function Hero() {
  return (
    <section
      className="hero-section hero-3 bg-cover"
      style={{ backgroundImage: "url('/assets/images/hero/hero-bg.jpg')" }}
    >
      <div className="container-fluid">
        <div className="row g-4 align-items-center">
          <div className="col-xxl-8 col-xl-6">
            <div className="hero-content">
              <h6 className="wow fadeInUp">AI Voice Coach & Multi-Language Learning</h6>
              <h1 className="wow fadeInUp" data-wow-delay=".3s">
                Learn languages by{" "}
                <span>speaking them.</span>
              </h1>
              <p className="wow fadeInUp" data-wow-delay=".5s">
                Vak Vāṇī combines a live AI voice coach, script mastery, voice
                translation, and exam prep — across Nepali, Japanese, Spanish,
                Korean, Arabic, French, Hindi & English.
              </p>
              <div className="btn-wrapper style1 wow fadeInUp" data-wow-delay=".6s">
                <a className="theme-btn" href="#">
                  Get Started Now
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="16"
                    height="16"
                    viewBox="0 0 16 16"
                    fill="none"
                  >
                    <g clipPath="url(#clip0_11_22)">
                      <path
                        d="M11.6118 3.61182L10.8991 4.32454L14.0706 7.49603H0V8.50398H14.0706L10.8991 11.6754L11.6118 12.3882L16 7.99997L11.6118 3.61182Z"
                        fill="white"
                      />
                    </g>
                    <defs>
                      <clipPath id="clip0_11_22">
                        <rect width="16" height="16" fill="white" />
                      </clipPath>
                    </defs>
                  </svg>
                </a>
                <a className="theme-btn style2 wow fadeInUp" data-wow-delay=".2s" href="#">
                  Download App <i className="fa-brands fa-android" />
                </a>
              </div>
            </div>
          </div>
          <div className="col-xxl-4 col-xl-6 wow fadeInUp" data-wow-delay=".3s">
            <div className="hero-image">
              <div className="hero-phone-primary">
                <PhoneFrame screen="aiCoach" />
              </div>
              <div className="hero-phone-secondary">
                <PhoneFrame screen="homeMomentum" compact />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
