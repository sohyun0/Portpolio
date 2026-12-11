import Link from "next/link";

import { Badge } from "@/shared/components/Badge";
import { Icon } from "@/shared/components/Icon";

import styles from "./style.module.css";

type ArchiveCardProps = {
  category: string;
  title: string;
  description: string;
  date: string;
  href?: string;
  badge?: string;
  variant?: "line" | "background";
};
export function ArchiveCard({
  category,
  title,
  description,
  date,
  href,
  badge,
  variant = "line",
}: ArchiveCardProps) {
  return (
    <article className={`${styles.card} ${styles[variant]}`}>
      <div className={styles.top}>
        <span className="type-subheading-xs">{category}</span>
        {badge && <Badge>{badge}</Badge>}
      </div>
      <div className={styles.content}>
        <h3 className="type-subheading-m">
          {href ? <Link href={href}>{title}</Link> : title}
        </h3>
        <p className="type-body-s">{description}</p>
      </div>
      <div className={styles.bottom}>
        <span className="type-body-s">{date}</span>
        {href && (
          <span
            className={`${styles.action} type-subheading-s`}
            aria-hidden="true"
          >
            프로젝트 보기 <Icon name="arrow-right" size="sm" />
          </span>
        )}
      </div>
    </article>
  );
}
