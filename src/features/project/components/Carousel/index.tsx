"use client";

import { useState, useSyncExternalStore } from "react";

import { A11y } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";

import "swiper/css";
import { CarouselControl } from "../CarouselControl";
import styles from "./style.module.css";

import type { ReactNode } from "react";
import type { Swiper as SwiperInstance } from "swiper";

type CarouselProps = {
  slides: { id: string; content: ReactNode }[];
  label: string;
};

const subscribeMotion = (callback: () => void) => {
  const media = window.matchMedia("(prefers-reduced-motion: reduce)");
  media.addEventListener("change", callback);
  return () => media.removeEventListener("change", callback);
};
const getReducedMotion = () =>
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

export function Carousel({ slides, label }: CarouselProps) {
  const reducedMotion = useSyncExternalStore(
    subscribeMotion,
    getReducedMotion,
    () => false,
  );
  const [swiper, setSwiper] = useState<SwiperInstance | null>(null);
  const [selected, setSelected] = useState(0);
  if (!slides.length) return null;
  const index = Math.min(selected, slides.length - 1);
  return (
    <section
      aria-label={label}
      aria-roledescription="캐러셀"
      className={styles.carousel}
    >
      <Swiper
        className={styles.viewport}
        modules={[A11y]}
        slidesPerView={1}
        loop={slides.length > 1}
        loopPreventsSliding={false}
        onSwiper={setSwiper}
        onSlideChange={(instance) => setSelected(instance.realIndex)}
        a11y={{
          enabled: true,
          slideRole: "group",
          itemRoleDescriptionMessage: "슬라이드",
          slideLabelMessage: "{{index}} / {{slidesLength}}",
        }}
        speed={reducedMotion ? 0 : 300}
      >
        {slides.map((slide) => (
          <SwiperSlide key={slide.id}>
            {({ isActive }) => <div inert={!isActive}>{slide.content}</div>}
          </SwiperSlide>
        ))}
      </Swiper>
      {slides.length > 1 && (
        <CarouselControl
          index={index}
          total={slides.length}
          onSelect={(next) => swiper?.slideToLoop(next)}
          onPrevious={() => swiper?.slidePrev()}
          onNext={() => swiper?.slideNext()}
        />
      )}
    </section>
  );
}
