import clsx from "clsx";

import styles from "./style.module.css";

import type { HTMLAttributes } from "react";

type TagProps = HTMLAttributes<HTMLSpanElement> & {
  shape?: "round" | "round-square" | "square";
};

export function Tag({ shape = "round", className, ...props }: TagProps) {
  return (
    <span className={clsx(styles.tag, styles[shape], className)} {...props} />
  );
}
