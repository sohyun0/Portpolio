import Image from "next/image";

import styles from "./style.module.css";

const images = {
  "design-system": "/assets/pages/main/selected-work-design-system.png",
  classcloud: "/assets/pages/main/selected-work-classcloud.png",
  etland: "/assets/pages/main/selected-work-etland.png",
  plango: "/assets/pages/main/selected-work-plango.png",
  reboot: "/assets/pages/main/selected-work-reboot.png",
} as const;

type SelectedWorkImageProps = {
  project: keyof typeof images;
  alt: string;
};

export function SelectedWorkImage({ project, alt }: SelectedWorkImageProps) {
  return (
    <div className={styles.image}>
      <Image
        src={images[project]}
        alt={alt}
        fill
        sizes="(max-width: 56.25rem) 100vw, 60vw"
      />
    </div>
  );
}
