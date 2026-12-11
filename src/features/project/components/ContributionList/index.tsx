import styles from "./style.module.css";
type ContributionListProps = {
  label: string;
  description: string;
  count?: string;
  sublabel?: string;
  variant?: "default" | "point" | "point-block";
};
export function ContributionList({
  label,
  description,
  count,
  sublabel,
  variant = "default",
}: ContributionListProps) {
  return (
    <div className={`${styles.item} ${styles[variant]}`}>
      <strong>{label}</strong>
      {variant === "point-block" ? (
        <div className={styles.detail}>
          {sublabel && <strong>{sublabel}</strong>}
          <span className={styles.description}>{description}</span>
        </div>
      ) : (
        <span className={styles.description}>{description}</span>
      )}
      {count && <span className={styles.count}>{count}</span>}
    </div>
  );
}
