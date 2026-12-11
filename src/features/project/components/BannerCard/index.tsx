import styles from "./style.module.css";
type BannerCardProps = {
  name: string;
  title: string;
  description: string;
  cover?: boolean;
  eyebrow?: string;
};
export function BannerCard({
  name,
  title,
  description,
  cover = false,
  eyebrow,
}: BannerCardProps) {
  return (
    <div className={`${styles.card} ${cover ? styles.cover : ""}`}>
      <div>
        <p className={styles.name}>{name}</p>
        {eyebrow && <p className={styles.eyebrow}>{eyebrow}</p>}
        <p className={styles.title}>{title}</p>
      </div>
      <p className={styles.description}>{description}</p>
    </div>
  );
}
