import { QuickLink } from "../QuickLink";
import styles from "./style.module.css";
type Item = { href: string; number: string; label: string };
type QuickMenuProps = { items: Item[]; currentHref?: string };
export function QuickMenu({ items, currentHref }: QuickMenuProps) {
  return (
    <nav aria-label="이 프로젝트의 목차" className={styles.menu}>
      <p className="type-subheading-s-en">IN THIS CASE</p>
      <ul>
        {items.map((item) => (
          <li key={item.href}>
            <QuickLink {...item} current={currentHref === item.href} />
          </li>
        ))}
      </ul>
    </nav>
  );
}
