"use client";

import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Navigation } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import { reviews } from "@/data/home";

export default function Reviews() {
  return (
    <section className="rev-sec" id="reviews">
      <div className="sec">
        <div className="car-head center">
          <div className="eyebrow">{reviews.eyebrow}</div>
          <h2>{reviews.title}</h2>
          <p>{reviews.subtitle}</p>
        </div>

        <div className="rv-wrap">
          <button type="button" className="rv-nav prev rv-prev" aria-label="Previous reviews">
            ‹
          </button>

          <Swiper
            className="rv-swiper"
            modules={[Autoplay, Navigation]}
            loop={true}
            grabCursor={true}
            speed={650}
            spaceBetween={16}
            slidesPerView={1.15}
            autoplay={{
              delay: 2800,
              disableOnInteraction: false,
              pauseOnMouseEnter: true,
            }}
            navigation={{
              prevEl: ".rv-prev",
              nextEl: ".rv-next",
            }}
            breakpoints={{
              680: { slidesPerView: 2, spaceBetween: 16 },
              1001: { slidesPerView: 3, spaceBetween: 16 },
            }}
          >
            {reviews.items.map((r) => (
              <SwiperSlide key={r.name} className="rv-slide-item">
                <div className="rv rv-card">
                  <div>
                    <div className="stars">★★★★★</div>
                    <p style={{ margin: "8px 0 12px" }}>{r.text}</p>
                  </div>
                  <div className="who">
                    <b>{r.name}</b>
                    <small>via {r.source}</small>
                  </div>
                </div>
              </SwiperSlide>
            ))}
          </Swiper>

          <button type="button" className="rv-nav next rv-next" aria-label="Next reviews">
            ›
          </button>
        </div>
      </div>
    </section>
  );
}
