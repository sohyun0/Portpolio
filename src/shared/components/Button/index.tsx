import clsx from "clsx";

import styles from "./style.module.css";

import type { ButtonHTMLAttributes, ReactNode } from "react";

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  color?: "primary" | "neon" | "black" | "white" | "gray";
  shape?: "square" | "round";
  icon?: ReactNode;
  iconPosition?: "left" | "right";
};

export function Button({
  color = "primary",
  shape = "square",
  icon,
  iconPosition = "right",
  className,
  children,
  type = "button",
  ...props
}: ButtonProps) {
  return (
    <button
      className={clsx(styles.button, styles[color], styles[shape], className)}
      type={type}
      {...props}
    >
      {icon && iconPosition === "left" && (
        <span className={styles.icon} aria-hidden="true">
          {icon}
        </span>
      )}
      {children}
      {icon && iconPosition === "right" && (
        <span className={styles.icon} aria-hidden="true">
          {icon}
        </span>
      )}
    </button>
  );
}
