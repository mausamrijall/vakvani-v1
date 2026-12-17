import { featureProvide } from "@/data/content";

const delays = [".3s", ".5s", ".7s"];

export default function FeatureProvide() {
  return (
    <section className="feature-provide-section fix section-padding pt-0" id="features">
      <div className="container">
        <div className="section-title text-center mxw-685 mx-auto mb-60">
          <div className="subtitle wow fadeInUp" data-wow-delay=".2s">
            Our Features <img src="/assets/images/icon/fireIcon.svg" alt="icon" />
          </div>
          <h2 className="title wow fadeInUp" data-wow-delay=".4s">
            We Provide the Best Quality
          </h2>
        </div>
        <div className="row">
          {featureProvide.map((item, index) => (
            <div
              key={item.title}
              className="col-xl-4 col-lg-6 col-md-6 wow fadeInUp"
              data-wow-delay={delays[index]}
            >
              <div
                className={`feature-provide-box-items ${
                  item.style ? item.style : ""
                }`}
              >
                <div className="item-shape">
                  <img src="/assets/images/services/item-shape.png" alt="img" />
                </div>
                <div className="item-shape-2">
                  <img
                    src="/assets/images/services/item-shape-2.png"
                    alt="img"
                  />
                </div>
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
