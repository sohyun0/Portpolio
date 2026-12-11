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
        <p className={`${styles.name} ${cover ? "type-heading-l" : ""}`}>
          {name}
        </p>
        {eyebrow && (
          <p className={`${styles.eyebrow} type-heading-xxs`}>{eyebrow}</p>
        )}
        <p className={`${styles.title} ${cover ? "type-subheading-l" : ""}`}>
          {title}
        </p>
      </div>
      <p className={`${styles.description} type-body-l`}>{description}</p>
    </div>
  );
}
