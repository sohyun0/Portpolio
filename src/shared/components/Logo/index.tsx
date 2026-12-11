import clsx from "clsx";

import styles from "./style.module.css";

import type { HTMLAttributes } from "react";

type LogoProps = HTMLAttributes<HTMLSpanElement> & { tone?: "dark" | "light" };
export function Logo({ tone = "dark", className, ...props }: LogoProps) {
  return (
    <span
      className={clsx(
        styles.logo,
        "type-display-brand",
        styles[tone],
        className,
      )}
      {...props}
    >
      WI SOHYUN PORTFOLIO
      <span className={styles.dot} aria-hidden="true" />
    </span>
  );
}
