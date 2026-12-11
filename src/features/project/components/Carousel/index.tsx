"use client";
import { useState } from "react";

import { CarouselControl } from "../CarouselControl";
import styles from "./style.module.css";

import type { ReactNode } from "react";
type CarouselProps = {
  slides: { id: string; content: ReactNode }[];
  label: string;
};
export function Carousel({ slides, label }: CarouselProps) {
  const [selected, setSelected] = useState(0);
  if (!slides.length) return null;
  const index = Math.min(selected, slides.length - 1);
  return (
    <section
      aria-label={label}
      aria-roledescription="carousel"
      className={styles.carousel}
    >
      <div
        key={slides[index].id}
        role="group"
        aria-roledescription="slide"
        aria-label={`${index + 1} / ${slides.length}`}
      >
        {slides[index].content}
      </div>
      <CarouselControl
        index={index}
        total={slides.length}
        onSelect={setSelected}
      />
    </section>
  );
}
