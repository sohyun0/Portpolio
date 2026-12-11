import { Filter } from "../Filter";
import styles from "./style.module.css";

type Option = { value: string; label: string };
type TabFilterProps = {
  label: string;
  options: Option[];
  value: string;
  onChange: (value: string) => void;
};
export function TabFilter({ label, options, value, onChange }: TabFilterProps) {
  return (
    <div role="group" aria-label={label} className={styles.filters}>
      {options.map((option) => (
        <Filter
          key={option.value}
          selected={option.value === value}
          onClick={() => onChange(option.value)}
        >
          {option.label}
        </Filter>
      ))}
    </div>
  );
}
