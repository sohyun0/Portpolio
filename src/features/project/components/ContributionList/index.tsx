import styles from "./style.module.css";
type ContributionListProps = {
  label: string;
  description: string;
  count?: string;
  variant?: "default" | "point" | "point-block";
};
export function ContributionList({
  label,
  description,
  count,
  variant = "default",
}: ContributionListProps) {
  return (
    <div className={`${styles.item} ${styles[variant]}`}>
      <strong>{label}</strong>
      <span className={styles.description}>{description}</span>
      {count && <span className={styles.count}>{count}</span>}
    </div>
  );
}
