import clsx from "clsx";
import { ArrowUpRight, Mail } from "lucide-react";

import styles from "./style.module.css";

import type { AnchorHTMLAttributes } from "react";

type ContactLinkProps = AnchorHTMLAttributes<HTMLAnchorElement> & {
  href: string;
  kind: "email" | "github";
  variant?: "icon" | "label";
};
export function ContactLink({
  kind,
  variant = "icon",
  className,
  children,
  ...props
}: ContactLinkProps) {
  return (
    <a
      className={clsx(
        styles.link,
        styles[variant],
        variant === "icon" && "type-body-m-en",
        className,
      )}
      {...props}
    >
      {variant === "icon" ? (
        kind === "email" ? (
          <Mail
            className={styles.leadingIcon}
            size="1.125rem"
            strokeWidth={1.5}
            aria-hidden="true"
          />
        ) : (
          <span className={styles.githubIcon} aria-hidden="true" />
        )
      ) : (
        <span className={`${styles.label} type-caption-s-en`}>
          {kind === "email" ? "EMAIL" : "GITHUB"}
        </span>
      )}
      <span
        className={clsx(styles.value, variant === "label" && "type-caption-m")}
      >
        {children}
      </span>
      {variant === "icon" && (
        <ArrowUpRight size="1.125rem" strokeWidth={1.5} aria-hidden="true" />
      )}
    </a>
  );
}
