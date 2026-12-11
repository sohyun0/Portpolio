import clsx from "clsx";

import styles from "./style.module.css";

import type { HTMLAttributes } from "react";

type BadgeProps = HTMLAttributes<HTMLSpanElement> & {
  variant?:
    "default" | "positive-tint" | "positive" | "negative-tint" | "negative";
};

export function Badge({
  variant = "default",
  className,
  ...props
}: BadgeProps) {
  return (
    <span
      className={clsx(
        styles.badge,
        "type-caption-s",
        styles[variant],
        className,
      )}
      {...props}
    />
  );
}
