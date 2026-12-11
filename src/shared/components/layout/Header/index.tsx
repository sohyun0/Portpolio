import Link from "next/link";

import { Icon } from "@/shared/components/Icon";
import { Logo } from "@/shared/components/Logo";

import styles from "./style.module.css";

const navigation = [
  { label: "ABOUT", href: "/#about" },
  { label: "PROJECT", href: "/#project" },
  { label: "ARCHIVE", href: "/#archive" },
  { label: "CONTACT", href: "/#contact" },
];

export function Header() {
  return (
    <header className={styles.header}>
      <div className={styles.container}>
        <Link
          href="/"
          aria-label="위소현 포트폴리오 홈"
          className={styles.home}
        >
          <Logo />
        </Link>
        <nav aria-label="주 메뉴">
          <ul className={styles.navigation}>
            {navigation.map(({ label, href }) => (
              <li key={href}>
                <Link href={href}>
                  {label}
                  {label === "CONTACT" && (
                    <Icon name="arrow-up-right" size="sm" />
                  )}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  );
}
