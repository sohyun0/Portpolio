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
      <p className={`${styles.eyebrow} type-caption-s-en`}>{eyebrow}</p>
      <h1 className="type-heading-l">{title}</h1>
      <p className={`${styles.description} type-body-l`}>{description}</p>
    </header>
  );
}
