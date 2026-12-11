"use client";

import { useEffect } from "react";

export function HomeMotion() {
  useEffect(() => {
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let timer: ReturnType<typeof setTimeout> | undefined;
    let userScrolling = false;
    let previousY = window.scrollY;
    let direction = 0;
    const markUserScroll = () => {
      userScrolling = true;
    };
    const onKeyDown = (event: KeyboardEvent) => {
      if (["ArrowDown", "PageDown", " "].includes(event.key)) markUserScroll();
    };
    const cancelScroll = () => {
      userScrolling = false;
      clearTimeout(timer);
      previousY = window.scrollY;
    };
    const onScroll = () => {
      const currentY = window.scrollY;
      if (!userScrolling || reducedMotion.matches) {
        previousY = currentY;
        return;
      }
      if (currentY !== previousY) direction = Math.sign(currentY - previousY);
      previousY = currentY;
      clearTimeout(timer);
      timer = setTimeout(() => {
        userScrolling = false;
        if (direction <= 0 || reducedMotion.matches) return;
        for (const [currentId, nextId] of [
          ["hero", "about"],
          ["about", "project"],
        ]) {
          const current = document.getElementById(currentId);
          const next = document.getElementById(nextId);
          if (!current || !next) continue;
          const start = current.getBoundingClientRect().top + window.scrollY;
          const end = next.getBoundingClientRect().top + window.scrollY;
          if (
            window.scrollY > start + current.offsetHeight / 2 &&
            window.scrollY < end
          ) {
            window.scrollTo({ top: end, behavior: "smooth" });
            break;
          }
        }
      }, 150);
    };
    window.addEventListener("wheel", markUserScroll, { passive: true });
    window.addEventListener("touchmove", markUserScroll, { passive: true });
    window.addEventListener("keydown", onKeyDown);
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", cancelScroll);
    const cleanupScroll = () => {
      window.removeEventListener("wheel", markUserScroll);
      window.removeEventListener("touchmove", markUserScroll);
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", cancelScroll);
      clearTimeout(timer);
    };
    if (reducedMotion.matches || !("IntersectionObserver" in window))
      return cleanupScroll;
    const elements =
      document.querySelectorAll<HTMLElement>("[data-home-reveal]");
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.add("home-revealed");
            observer.unobserve(entry.target);
          }
        }
      },
      { threshold: 0.1 },
    );
    const observe = (element: HTMLElement) => {
      if (
        !element.classList.contains("home-reveal-pending") &&
        element.getBoundingClientRect().top > window.innerHeight
      ) {
        element.classList.add("home-reveal-pending");
        observer.observe(element);
      }
    };
    elements.forEach(observe);
    const mutations = new MutationObserver((records) => {
      for (const record of records)
        for (const node of record.addedNodes) {
          if (!(node instanceof HTMLElement)) continue;
          if (node.matches("[data-home-reveal]")) observe(node);
          node
            .querySelectorAll<HTMLElement>("[data-home-reveal]")
            .forEach(observe);
        }
    });
    const page = document.getElementById("home-page");
    if (page) mutations.observe(page, { childList: true, subtree: true });
    return () => {
      cleanupScroll();
      mutations.disconnect();
      observer.disconnect();
      document
        .querySelectorAll<HTMLElement>("[data-home-reveal]")
        .forEach((element) =>
          element.classList.remove("home-reveal-pending", "home-revealed"),
        );
    };
  }, []);
  return null;
}
