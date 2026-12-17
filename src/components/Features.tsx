import { featureBoxes } from "@/data/content";

const delays = [".3s", ".5s", ".7s"];

export default function Features() {
  return (
    <section className="feature-section fix section-padding pt-0">
      <div className="container">
        <div className="row g-4">
          {featureBoxes.map((item, index) => (
            <div
              key={item.title}
              className="col-xl-4 col-lg-6 col-md-6 wow fadeInUp"
              data-wow-delay={delays[index]}
            >
              <div className="feature-box-items">
                <div className="icon">
                  <img src={item.icon} alt="img" />
                </div>
                <div className="content">
                  <h3>{item.title}</h3>
                  <p>{item.text}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
