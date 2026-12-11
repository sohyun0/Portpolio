import styles from "./style.module.css";

type CounterProps = { current: number; total: number };

export function Counter({ current, total }: CounterProps) {
  return (
    <span
      className={`${styles.counter} type-subheading-xs`}
      aria-label={`${total}개 중 ${current}개`}
    >
      <span>{current}</span>
      <span aria-hidden="true">/</span>
      <span>{total}</span>
    </span>
  );
}
