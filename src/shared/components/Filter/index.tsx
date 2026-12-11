import clsx from "clsx";

import styles from "./style.module.css";

import type { ButtonHTMLAttributes } from "react";

type FilterProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  selected?: boolean;
};

export function Filter({
  selected = false,
  className,
  type = "button",
  ...props
}: FilterProps) {
  return (
    <button
      type={type}
      aria-pressed={selected}
      className={clsx(styles.filter, selected && styles.selected, className)}
      {...props}
    />
  );
}
