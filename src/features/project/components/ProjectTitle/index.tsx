import styles from "./style.module.css";
type ProjectTitleProps = {
  title: string;
  description: string;
  eyebrow?: string;
};
export function ProjectTitle({
  title,
  description,
  eyebrow = "PROJECT / INFORMATION",
}: ProjectTitleProps) {
  return (
    <header className={styles.title}>
      <p className={styles.eyebrow}>{eyebrow}</p>
      <h1>{title}</h1>
      <p className={styles.description}>{description}</p>
    </header>
  );
}
