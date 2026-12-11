import styles from "./style.module.css";
type QuickLinkProps = {
  href: string;
  number: string;
  label: string;
  current?: boolean;
};
export function QuickLink({
  href,
  number,
  label,
  current = false,
}: QuickLinkProps) {
  return (
    <a
      href={href}
      className={`${styles.link} type-subheading-s`}
      aria-current={current ? "location" : undefined}
    >
      <span className={`${styles.number} type-subheading-s-en`}>{number}</span>
      <span>{label}</span>
    </a>
  );
}
