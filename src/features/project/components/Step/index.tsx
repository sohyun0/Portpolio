import styles from "./style.module.css";
type StepProps = {
  title: string;
  description: string;
  number?: string;
  numberStyle?: "default" | "circle";
  display?: "inline" | "block";
  point?: boolean;
  pointSize?: "sm" | "md" | "lg";
};
export function Step({
  title,
  description,
  number,
  numberStyle = "default",
  display = "inline",
  point = false,
  pointSize = "sm",
}: StepProps) {
  return (
    <div
      className={`${styles.step} ${styles[display]} ${point ? `${styles.point} ${styles[`point-${pointSize}`]}` : ""}`}
    >
      {number && (
        <span
          className={`${styles.number} ${numberStyle === "circle" ? styles.circle : ""}`}
        >
          {number}
        </span>
      )}
      <div className={styles.content}>
        <strong>{title}</strong>
        <p>{description}</p>
      </div>
    </div>
  );
}
