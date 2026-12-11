import { Search } from "lucide-react";

import styles from "./style.module.css";

import type { InputHTMLAttributes } from "react";

type SearchBarProps = Omit<InputHTMLAttributes<HTMLInputElement>, "type"> & {
  label: string;
};

export function SearchBar({ label, ...inputProps }: SearchBarProps) {
  return (
    <div className={styles.search}>
      <input
        {...inputProps}
        type="search"
        aria-label={label}
        className={styles.input}
      />
      <button className={styles.submit} type="submit" aria-label="검색">
        <Search aria-hidden="true" size="1.125rem" strokeWidth={1.5} />
      </button>
    </div>
  );
}
