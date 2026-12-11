import clsx from "clsx";

import styles from "./style.module.css";

import type { ButtonHTMLAttributes, ReactNode } from "react";

type IconButtonProps = Omit<
  ButtonHTMLAttributes<HTMLButtonElement>,
  "children" | "aria-label"
> & { "aria-label": string; icon: ReactNode; size?: "sm" | "md" };
export function IconButton({
  icon,
  size = "sm",
  className,
  type = "button",
  ...props
}: IconButtonProps) {
  return (
    <button
      type={type}
      className={clsx(styles.button, styles[size], className)}
      {...props}
    >
      <span aria-hidden="true">{icon}</span>
    </button>
  );
}
