import Link from "next/link";

import { Icon } from "@/shared/components/Icon";

import styles from "./style.module.css";
type BreadcrumbProps = { href: string; label?: string };
export function Breadcrumb({ href, label = "프로젝트 목록" }: BreadcrumbProps) {
  return (
    <nav aria-label="프로젝트 경로" className={styles.breadcrumb}>
      <Link href={href} className="type-subheading-s">
        <Icon name="arrow-left" size="sm" />
        {label}
      </Link>
    </nav>
  );
}
