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
      {eyebrow && <p className={styles.eyebrow}>{eyebrow}</p>}
      <h3>{title}</h3>
      <div className={styles.content}>{children}</div>
    </section>
  );
}
