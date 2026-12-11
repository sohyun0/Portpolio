import Link from "next/link";

import { Container } from "@/shared/components/Container";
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
      <Container as="div" className={styles.container}>
        <Link
          href="/"
          aria-label="WI SOHYUN PORTFOLIO 홈"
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
      </Container>
    </header>
  );
}
