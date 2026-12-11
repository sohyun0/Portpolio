import styles from "./style.module.css";

import type { ReactNode } from "react";
type DescriptionCardProps = {
  title: string;
  eyebrow?: string;
  children: ReactNode;
  size?: "sm" | "md";
  variant?: "description" | "steps" | "slot";
};
export function DescriptionCard({
  title,
  eyebrow,
  children,
  size = "md",
  variant = "description",
}: DescriptionCardProps) {
  return (
    <section className={`${styles.card} ${styles[size]} ${styles[variant]}`}>
      {eyebrow && (
        <p className={`${styles.eyebrow} type-subheading-xs`}>{eyebrow}</p>
      )}
      <h3 className={size === "sm" ? "type-subheading-m" : "type-subheading-l"}>
        {title}
      </h3>
      <div
        className={`${styles.content} ${size === "sm" ? "type-body-s" : "type-body-m"}`}
      >
        {children}
      </div>
    </section>
  );
}
