import styles from "./style.module.css";
type CaptionProps = { title: string; children: string };
export function Caption({ title, children }: CaptionProps) {
  return (
    <div className={styles.caption}>
      <strong className="type-subheading-l">{title}</strong>
      <p className="type-body-m">{children}</p>
    </div>
  );
}
