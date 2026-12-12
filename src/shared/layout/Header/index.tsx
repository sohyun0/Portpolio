"use client";

import Link from "next/link";
import { useEffect, useId, useState } from "react";

import { Menu, X } from "lucide-react";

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
  const [open, setOpen] = useState(false);
  const navId = useId();
  useEffect(() => {
    if (!open) return;
    const close = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
        document.getElementById(`${navId}-button`)?.focus();
      }
    };
    window.addEventListener("keydown", close);
    return () => window.removeEventListener("keydown", close);
  }, [open, navId]);
  return (
    <header className={styles.header}>
      <Container as="div" className={styles.container}>
        <Link
          href="/"
          aria-label="WI SOHYUN PORTFOLIO 홈"
          className={styles.home}
          onClick={() => setOpen(false)}
        >
          <Logo className={styles.brand} />
        </Link>
        <button
          id={`${navId}-button`}
          className={styles.menuButton}
          aria-expanded={open}
          aria-controls={navId}
          aria-label={open ? "메뉴 닫기" : "메뉴 열기"}
          onClick={() => setOpen(!open)}
          type="button"
        >
          {open ? (
            <X size="1.5rem" aria-hidden="true" />
          ) : (
            <Menu size="1.5rem" aria-hidden="true" />
          )}
        </button>
        <nav
          id={navId}
          aria-label="주 메뉴"
          className={`${styles.nav} ${open ? styles.open : ""}`}
        >
          <ul className={styles.navigation}>
            {navigation.map(({ label, href }) => (
              <li key={href}>
                <Link
                  className="type-subheading-s"
                  href={href}
                  onClick={() => setOpen(false)}
                >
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
