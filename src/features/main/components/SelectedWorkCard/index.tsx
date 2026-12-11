import Link from "next/link";

import { Icon } from "@/shared/components/Icon";

import styles from "./style.module.css";

import type { ReactNode } from "react";

type SelectedWorkCardProps = {
  category: string;
  title: string;
  description: string;
  href?: string;
  image?: ReactNode;
  imagePosition?: "left" | "right";
};
export function SelectedWorkCard({
  category,
  title,
  description,
  href,
  image,
  imagePosition = "left",
}: SelectedWorkCardProps) {
  return (
    <article className={`${styles.card} ${styles[imagePosition]}`}>
      <div className={styles.image}>{image}</div>
      <div className={styles.content}>
        <p className={`${styles.category} type-caption-s`}>{category}</p>
        <h3 className="type-heading-s">
          {href ? <Link href={href}>{title}</Link> : title}
        </h3>
        <p className={`${styles.description} type-body-s`}>{description}</p>
        {href && (
          <span
            className={`${styles.action} type-subheading-s`}
            aria-hidden="true"
          >
            구현 과정과 사례 보기 <Icon name="arrow-right" size="sm" />
          </span>
        )}
      </div>
    </article>
  );
}
