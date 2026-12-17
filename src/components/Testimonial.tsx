"use client";

import { useSyncExternalStore } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Navigation } from "swiper/modules";
import { testimonials } from "@/data/content";

function initialsOf(name: string) {
  return name
    .split(" ")
    .map((part) => part.charAt(0))
    .join("")
    .slice(0, 2)
    .toUpperCase();
}

export default function Testimonial() {
  /* The Swiper slider must not run during static prerender (`new Date()`
     inside Swiper is blocked by Next.js for prerendered pages). This is
     the canonical "only render on the client" subscription. */
  const mounted = useSyncExternalStore(
    () => () => {},
    () => true,
    () => false,
  );

  return (
    <section
      className="testimonial-section-3 section-padding fix section-padding bg-cover"
      id="testimonial"
      style={{ backgroundImage: "url('/assets/images/testimoial/bg.jpg')" }}
    >
      <div className="container">
        <div className="section-title-area">
          <div className="section-title">
            <div className="subtitle wow fadeInUp">
              Testimonial{" "}
              <img src="/assets/images/icon/fireIcon.svg" alt="icon" />
            </div>
            <h2 className="title mb-0 wow fadeInUp" data-wow-delay=".3s">
              Testimonials beloved clients.
            </h2>
          </div>
          <div className="array-button">
            <button className="array-prev" aria-label="Previous testimonial">
              <i className="fa-regular fa-arrow-left-long" />
            </button>
            <button className="array-next" aria-label="Next testimonial">
              <i className="fa-regular fa-arrow-right-long" />
            </button>
          </div>
        </div>

        {mounted ? (
          <Swiper
            className="testimonial-slider-3"
            modules={[Autoplay, Navigation]}
            spaceBetween={30}
            speed={1500}
            loop
            autoplay={{ delay: 1500, disableOnInteraction: false }}
            navigation={{ nextEl: ".array-next", prevEl: ".array-prev" }}
          >
            {testimonials.map((item, index) => (
              <SwiperSlide key={index}>
                <div className="testimonial-wrapper-3">
                  <div className="tesimonial-content">
                    <p>{item.quote}</p>
                    <div className="client-info-area">
                      <div className="client-content">
                        <h3>{item.name}</h3>
                        <span>{item.role}</span>
                      </div>
                      <div className="testi-logo">
                        <span className="pf-avatar" style={{ width: 34, height: 34, fontSize: 15, borderRadius: 10 }}>
                          <i className="fa-solid fa-bolt" style={{ fontSize: 14 }} />
                        </span>
                      </div>
                    </div>
                  </div>
                  <div className="thumb">
                    <span
                      className="pf-avatar"
                      aria-hidden="true"
                      style={{
                        width: 92,
                        height: 92,
                        borderRadius: "50%",
                        fontSize: 30,
                        fontWeight: 800,
                        fontFamily: "var(--vv-font-head)",
                      }}
                    >
                      {initialsOf(item.name)}
                    </span>
                  </div>
                </div>
              </SwiperSlide>
            ))}
          </Swiper>
        ) : (
          <div className="testimonial-slider-3" />
        )}
      </div>
    </section>
  );
}
