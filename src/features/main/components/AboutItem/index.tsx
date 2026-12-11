import { Icon } from "@/shared/components/Icon";

import styles from "./style.module.css";

import type { IconName } from "@/shared/components/Icon";

type AboutItemProps = { title: string; description: string; icon: IconName };
export function AboutItem({ title, description, icon }: AboutItemProps) {
  return (
    <div className={styles.item}>
      <span className={styles.icon}>
        <Icon name={icon} />
      </span>
      <div className={styles.content}>
        <strong>{title}</strong>
        <p>{description}</p>
      </div>
    </div>
  );
}
