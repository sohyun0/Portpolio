"use client";

import { useEffect, useState } from "react";

import { QuickMenu } from "../components/QuickMenu";
import { ScrollProgress } from "../components/ScrollProgress";
import styles from "./style.module.css";

type Item = { href: string; number: string; label: string };

export function ProjectProgress({ contentId }: { contentId: string }) {
  const [progress, setProgress] = useState(0);
  useEffect(() => {
    const content = document.getElementById(contentId);
    if (!content) return;
    document.documentElement.classList.add("project-page-snap");
    let frame = 0;
    const update = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const rect = content.getBoundingClientRect();
        const distance = Math.max(0, content.offsetHeight - window.innerHeight);
        setProgress(
          distance
            ? Math.max(0, Math.min(100, (-rect.top / distance) * 100))
            : 100,
        );
      });
    };
    const observer = new ResizeObserver(update);
    observer.observe(content);
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    update();
    return () => {
      document.documentElement.classList.remove("project-page-snap");
      observer.disconnect();
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
      cancelAnimationFrame(frame);
    };
  }, [contentId]);
  return (
    <div className={styles.progress}>
      <ScrollProgress value={progress} />
    </div>
  );
}

export function ProjectNavigation({ items }: { items: Item[] }) {
  const [active, setActive] = useState(items[0]?.href);
  useEffect(() => {
    const update = () => {
      const threshold = window.innerHeight * 0.35;
      let current = items[0]?.href;
      for (const item of items) {
        const target = document.getElementById(item.href.slice(1));
        if (target && target.getBoundingClientRect().top <= threshold)
          current = item.href;
      }
      setActive(current);
    };
    window.addEventListener("scroll", update, { passive: true });
    update();
    return () => window.removeEventListener("scroll", update);
  }, [items]);
  return (
    <aside className={styles.sidebar}>
      <QuickMenu items={items} currentHref={active} />
    </aside>
  );
}
