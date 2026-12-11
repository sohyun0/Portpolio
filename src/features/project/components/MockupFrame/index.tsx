import styles from "./style.module.css";

import type { ReactNode } from "react";
type MockupFrameProps = {
  children: ReactNode;
  columns?: 1 | 2 | 3 | 4;
  background?: boolean;
  stacked?: boolean;
};
export function MockupFrame({
  children,
  columns = 1,
  background = true,
  stacked = false,
}: MockupFrameProps) {
  return (
    <div
      className={`${styles.frame} ${background ? styles.background : ""} ${styles[`columns${columns}`]} ${stacked ? styles.stacked : ""}`}
    >
      {children}
    </div>
  );
}
