import styles from "./style.module.css";

type SectionTitleProps = { title: string; description: string };
export function SectionTitle({ title, description }: SectionTitleProps) {
  return (
    <div className={styles.title}>
      <h2 className="type-display-l">
        {title}
        <span aria-hidden="true">.</span>
      </h2>
      <p className="type-body-s">{description}</p>
    </div>
  );
}
