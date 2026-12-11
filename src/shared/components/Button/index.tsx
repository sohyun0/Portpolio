import Link from "next/link";

import clsx from "clsx";

import styles from "./style.module.css";

import type { LinkProps } from "next/link";
import type {
  AnchorHTMLAttributes,
  ButtonHTMLAttributes,
  ReactNode,
} from "react";

type CommonProps = {
  color?: "primary" | "neon" | "black" | "white" | "gray";
  shape?: "square" | "round";
  icon?: ReactNode;
  iconPosition?: "left" | "right";
  children?: ReactNode;
};
type ButtonElementProps = CommonProps &
  ButtonHTMLAttributes<HTMLButtonElement> & { as?: "button" };
type AnchorElementProps = CommonProps &
  Omit<AnchorHTMLAttributes<HTMLAnchorElement>, "href" | "type"> & {
    as: "a";
    href: string;
    disabled?: never;
  };
type NextLinkElementProps = CommonProps &
  Omit<AnchorHTMLAttributes<HTMLAnchorElement>, keyof LinkProps | "type"> &
  Omit<LinkProps, "as"> & { as: "link"; disabled?: never };
export type ButtonProps =
  ButtonElementProps | AnchorElementProps | NextLinkElementProps;

export function Button({
  color = "primary",
  shape = "square",
  icon,
  iconPosition = "right",
  className,
  children,
  ...props
}: ButtonProps) {
  const css = clsx(
    styles.button,
    "type-subheading-s",
    styles[color],
    styles[shape],
    className,
  );
  const content = (
    <>
      {icon && iconPosition === "left" && (
        <span className={styles.icon} aria-hidden="true">
          {icon}
        </span>
      )}
      {children}
      {icon && iconPosition === "right" && (
        <span className={styles.icon} aria-hidden="true">
          {icon}
        </span>
      )}
    </>
  );
  if (props.as === "a") {
    const { as: _as, ...anchorProps } = props;
    void _as;
    return (
      <a className={css} {...anchorProps}>
        {content}
      </a>
    );
  }
  if (props.as === "link") {
    const { as: _as, ...linkProps } = props;
    void _as;
    return (
      <Link className={css} {...linkProps}>
        {content}
      </Link>
    );
  }
  const { as: _as, type = "button", ...buttonProps } = props;
  void _as;
  return (
    <button className={css} type={type} {...buttonProps}>
      {content}
    </button>
  );
}
