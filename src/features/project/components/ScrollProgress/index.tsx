import styles from "./style.module.css";

type ScrollProgressProps = {
  value: number;
};

export function ScrollProgress({ value }: ScrollProgressProps) {
  const progress = Number.isFinite(value)
    ? Math.min(100, Math.max(0, value))
    : 0;
  return (
    <div
      className={styles.track}
      role="progressbar"
      aria-label="본문 읽기 진행률"
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={Math.round(progress)}
      aria-valuetext={`${Math.round(progress)}% 읽음`}
    >
      <div
        className={styles.fill}
        style={{ transform: `scaleX(${progress / 100})` }}
      />
    </div>
  );
}
