import styles from "./style.module.css";

import type { ReactNode } from "react";
type ProjectInformationProps = {
  label: string;
  children: ReactNode;
  display?: "inline" | "block";
};
export function ProjectInformation({
  label,
  children,
  display = "block",
}: ProjectInformationProps) {
  return (
    <div className={`${styles.information} ${styles[display]}`}>
      <dt
        className={
          display === "block" ? "type-subheading-xs" : "type-subheading-s"
        }
      >
        {label}
      </dt>
      <dd className="type-body-m">{children}</dd>
    </div>
  );
}
