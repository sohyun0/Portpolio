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
      <strong className="type-subheading-s">{label}</strong>
      {variant === "point-block" ? (
        <div className={styles.detail}>
          {sublabel && (
            <strong className="type-subheading-s">{sublabel}</strong>
          )}
          <span className={`${styles.description} type-body-m`}>
            {description}
          </span>
        </div>
      ) : (
        <span className={`${styles.description} type-body-m`}>
          {description}
        </span>
      )}
      {count && (
        <span className={`${styles.count} type-subheading-m`}>{count}</span>
      )}
    </div>
  );
}
