import clsx from "clsx";

import styles from "./style.module.css";

import type { ButtonHTMLAttributes, ReactNode } from "react";

type TextButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  icon?: ReactNode;
  iconPosition?: "left" | "right";
};

export function TextButton({
  children,
  icon,
  iconPosition = "right",
  className,
  type = "button",
  ...props
}: TextButtonProps) {
  const iconElement = icon ? (
    <span className={styles.icon} aria-hidden="true">
      {icon}
    </span>
  ) : null;
  return (
    <button
      type={type}
      className={clsx(styles.button, "type-subheading-s", className)}
      {...props}
    >
      {iconPosition === "left" && iconElement}
      {children}
      {iconPosition === "right" && iconElement}
    </button>
  );
}
