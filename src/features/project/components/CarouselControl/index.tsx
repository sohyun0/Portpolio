"use client";
import { Icon } from "@/shared/components/Icon";
import { IconButton } from "@/shared/components/IconButton";

import styles from "./style.module.css";
type CarouselControlProps = {
  index: number;
  total: number;
  onSelect: (index: number) => void;
  onPrevious?: () => void;
  onNext?: () => void;
};
export function CarouselControl({
  index,
  total,
  onSelect,
  onPrevious,
  onNext,
}: CarouselControlProps) {
  if (total < 1) return null;
  return (
    <div className={styles.control}>
      <span className={`${styles.counter} type-body-m-en`} aria-live="polite">
        {String(index + 1).padStart(2, "0")} / {String(total).padStart(2, "0")}
      </span>
      <div className={styles.pages} aria-label="슬라이드 선택">
        {Array.from({ length: total }, (_, i) => (
          <button
            key={i}
            type="button"
            aria-label={`${i + 1}번 슬라이드`}
            aria-current={i === index ? "true" : undefined}
            onClick={() => onSelect(i)}
          />
        ))}
      </div>
      <div className={styles.buttons}>
        <IconButton
          aria-label="이전 슬라이드"
          icon={<Icon name="chevron-left" size="sm" />}
          size="sm"
          onClick={() =>
            onPrevious ? onPrevious() : onSelect((index - 1 + total) % total)
          }
        />
        <IconButton
          aria-label="다음 슬라이드"
          icon={<Icon name="chevron-right" size="sm" />}
          size="sm"
          onClick={() => (onNext ? onNext() : onSelect((index + 1) % total))}
        />
      </div>
    </div>
  );
}
