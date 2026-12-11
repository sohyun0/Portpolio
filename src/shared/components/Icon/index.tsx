import {
  ArrowDown,
  ArrowLeft,
  ArrowRight,
  ArrowUp,
  ArrowUpRight,
  Boxes,
  ChevronLeft,
  ChevronRight,
  CodeXml,
  Layers,
  Mail,
  PanelsTopLeft,
  Search,
} from "lucide-react";

import styles from "./style.module.css";

const icons = {
  "arrow-down": ArrowDown,
  "arrow-left": ArrowLeft,
  "arrow-right": ArrowRight,
  "arrow-up": ArrowUp,
  "arrow-up-right": ArrowUpRight,
  "chevron-left": ChevronLeft,
  "chevron-right": ChevronRight,
  boxes: Boxes,
  coding: CodeXml,
  layers: Layers,
  mail: Mail,
  "panels-top-left": PanelsTopLeft,
  search: Search,
};
export type IconName = keyof typeof icons | "github";
type IconProps = {
  name: IconName;
  size?: "sm" | "md";
  label?: string;
  className?: string;
};

export function Icon({ name, size = "md", label, className }: IconProps) {
  const iconSize = size === "sm" ? "1.125rem" : "1.5rem";
  if (name === "github")
    return (
      <span
        className={`${styles.github} ${className ?? ""}`}
        style={{ width: iconSize, height: iconSize }}
        role={label ? "img" : undefined}
        aria-label={label}
        aria-hidden={label ? undefined : true}
      />
    );
  const IconComponent = icons[name];
  return (
    <IconComponent
      className={className}
      size={iconSize}
      strokeWidth={size === "sm" ? 1.5 : 2}
      role={label ? "img" : undefined}
      aria-label={label}
      aria-hidden={label ? undefined : true}
    />
  );
}
