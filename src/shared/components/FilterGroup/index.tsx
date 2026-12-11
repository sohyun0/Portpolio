import styles from "./style.module.css";

type FilterOption = { value: string; label: string };
type FilterGroupProps = {
  label: string;
  options: FilterOption[];
  value: string;
  onChange: (value: string) => void;
};

export function FilterGroup({
  label,
  options,
  value,
  onChange,
}: FilterGroupProps) {
  return (
    <div role="group" aria-label={label} className={styles.group}>
      {options.map((option) => (
        <button
          className={`${styles.option} type-body-s`}
          key={option.value}
          type="button"
          aria-pressed={option.value === value}
          onClick={() => onChange(option.value)}
        >
          {option.label}
        </button>
      ))}
    </div>
  );
}
