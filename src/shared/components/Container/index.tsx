import clsx from "clsx";

import styles from "./style.module.css";

import type { ComponentPropsWithoutRef, ElementType, ReactNode } from "react";

type ContainerProps<T extends ElementType> = {
  as?: T;
  children?: ReactNode;
  className?: string;
} & Omit<ComponentPropsWithoutRef<T>, "as" | "children" | "className">;

export function Container<T extends ElementType = "section">({
  as,
  className,
  children,
  ...props
}: ContainerProps<T>) {
  const Component = as ?? "section";
  return (
    <Component className={clsx(styles.container, className)} {...props}>
      {children}
    </Component>
  );
}
