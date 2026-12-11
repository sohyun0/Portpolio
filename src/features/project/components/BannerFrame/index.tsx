import styles from "./style.module.css";

import type { ReactNode } from "react";
type BannerFrameProps = { banner: ReactNode; children: ReactNode };
export function BannerFrame({ banner, children }: BannerFrameProps) {
  return (
    <div className={styles.frame}>
      <div className={styles.banner}>{banner}</div>
      <div className={styles.content}>{children}</div>
    </div>
  );
}
