import { ArrowUp } from "lucide-react";

import styles from "./style.module.css";

import type { ButtonHTMLAttributes } from "react";

type TopButtonProps = ButtonHTMLAttributes<HTMLButtonElement>;

export function TopButton({ type = "button", ...props }: TopButtonProps) {
  return (
    <button
      type={type}
      className={`${styles.button} font-point type-top`}
      {...props}
    >
      <span>TOP</span>
      <ArrowUp size="1.5rem" strokeWidth={2} aria-hidden="true" />
    </button>
  );
}
