import { workSteps } from "@/data/content";
import PhoneFrame from "./ui/PhoneFrame";

const delays = [".2s", ".4s", ".2s", ".4s"];

export default function WorkProcess() {
  return (
    <section className="how-too-work section-padding fix pt-0">
      <div className="container">
        <div className="section-title mb-60">
          <div className="subtitle wow fadeInUp" data-wow-delay=".2s">
            How It Works <img src="/assets/images/icon/fireIcon.svg" alt="icon" />
          </div>
          <h2 className="title wow fadeInUp" data-wow-delay=".4s">
            Our Working Process
          </h2>
        </div>
        <div className="how-work-wrapper">
          <div className="row g-4 align-items-center">
            <div className="col-lg-8">
              <div className="how-work-content">
                <p className="text wow fadeInUp">
                  Start speaking from day one with guided daily prompts,
                  interactive script drills, and instant AI feedback built
                  around real-world conversations and exam goals.
                </p>
                <div className="row g-4">
                  {workSteps.map((step, index) => (
                    <div
                      key={step.number}
                      className="col-lg-6 wow fadeInUp"
                      data-wow-delay={delays[index]}
                    >
                      <div className="how-work-number-items">
                        <div className="number">{step.number}</div>
                        <div className="content">
                          <h3>{step.title}</h3>
                          <p>{step.text}</p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
            <div className="col-lg-4 wow fadeInUp" data-wow-delay=".3s">
              <div
                className="gap-image"
                style={{ display: "flex", justifyContent: "center" }}
              >
                <PhoneFrame screen="speakingStudio" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
