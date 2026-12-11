import styles from "./style.module.css";
type CaptionProps = { title: string; children: string };
export function Caption({ title, children }: CaptionProps) {
  return (
    <div className={styles.caption}>
      <strong>{title}</strong>
      <p>{children}</p>
    </div>
  );
}
