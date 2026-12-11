"use client";

import { useEffect } from "react";

export function HomeMotion() {
  useEffect(() => {
    const enableSnap = () =>
      document.documentElement.classList.add("home-snap-active");
    const disableSnap = () =>
      document.documentElement.classList.remove("home-snap-active");
    window.addEventListener("wheel", enableSnap, { passive: true });
    window.addEventListener("touchstart", enableSnap, { passive: true });
    window.addEventListener("resize", disableSnap);
    if (
      window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
      !("IntersectionObserver" in window)
    )
      return () => {
        window.removeEventListener("wheel", enableSnap);
        window.removeEventListener("touchstart", enableSnap);
        window.removeEventListener("resize", disableSnap);
        disableSnap();
      };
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
      window.removeEventListener("wheel", enableSnap);
      window.removeEventListener("touchstart", enableSnap);
      window.removeEventListener("resize", disableSnap);
      disableSnap();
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
