import { SearchBar } from "../SearchBar";
import styles from "./style.module.css";

import type { FormEventHandler, InputHTMLAttributes } from "react";

type TabSearchProps = {
  count: number;
  label?: string;
  searchLabel: string;
  searchProps?: Omit<
    InputHTMLAttributes<HTMLInputElement>,
    "type" | "aria-label"
  >;
  onSubmit?: FormEventHandler<HTMLFormElement>;
};
export function TabSearch({
  count,
  label = "전체",
  searchLabel,
  searchProps,
  onSubmit,
}: TabSearchProps) {
  return (
    <div className={styles.container}>
      <span className={styles.count}>
        <span className="type-caption-m">{label}</span>
        <strong className="type-subheading-s-en">{count}</strong>
      </span>
      <form role="search" onSubmit={onSubmit}>
        <SearchBar {...searchProps} label={searchLabel} />
      </form>
    </div>
  );
}
