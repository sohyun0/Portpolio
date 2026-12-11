import styles from "./style.module.css";

import type { ReactNode } from "react";
type MockupImageProps = {
  children: ReactNode;
  shadow?: "soft" | "default" | "none";
  outline?: boolean;
};
export function MockupImage({
  children,
  shadow = "soft",
  outline = false,
}: MockupImageProps) {
  return (
    <div
      className={`${styles.image} ${styles[shadow]} ${outline ? styles.outline : ""}`}
    >
      {children}
    </div>
  );
}
