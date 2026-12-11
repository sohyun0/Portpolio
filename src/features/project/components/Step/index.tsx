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
  const large = point ? pointSize === "md" : display === "block";
  const titleType =
    point && pointSize === "lg"
      ? "type-subheading-m"
      : large
        ? "type-subheading-l"
        : "type-subheading-s";
  const descriptionType =
    point && pointSize === "lg"
      ? "type-subheading-l"
      : large
        ? "type-body-m"
        : "type-body-s";
  return (
    <div
      className={`${styles.step} ${styles[display]} ${point ? `${styles.point} ${styles[`point-${pointSize}`]}` : ""}`}
    >
      {number && (
        <span
          className={`${styles.number} ${display === "block" ? "type-subheading-l-en" : ""} ${numberStyle === "circle" ? styles.circle : ""}`}
        >
          {number}
        </span>
      )}
      <div className={styles.content}>
        <strong className={titleType}>{title}</strong>
        <p className={descriptionType}>{description}</p>
      </div>
    </div>
  );
}
