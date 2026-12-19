"use client";

import { useEffect } from "react";

const SECTION_IDS = [
  "home",
  "about",
  "career",
  "service",
  "tech-stack",
  "certificates",
  "top-projects",
  "passion-projects",
  "plugins",
  "contact",
];

/**
 * Replaces the jQuery bits of js/script.js that worked on the server-rendered markup:
 *  - mobile menu open/close
 *  - smooth scroll when a nav item / #anchor is clicked (scrollIt)
 *  - highlighting the active nav item while scrolling (scroll-spy)
 */
export default function SiteBehaviors() {
  useEffect(() => {
    // ---------- mobile menu ----------
    const setOpen = (open: boolean) => {
      document
        .querySelectorAll(".mobile-menu, .minfo__app, .menu-overlay, .menu_toggle, .close-menu")
        .forEach((el) => el.classList.toggle("is-menu-open", open));
    };

    const onClick = (e: MouseEvent) => {
      const target = e.target as Element | null;
      if (!target) return;

      // mobile menu
      if (target.closest(".menu_toggle, .close-menu")) {
        const isOpen = document.querySelector(".mobile-menu")?.classList.contains("is-menu-open");
        setOpen(!isOpen);
        return;
      }
      if (target.closest(".mobile-menu .main-menu a, .menu-overlay")) setOpen(false);
      else if (!target.closest(".mobile-menu, .minfo__app, .menu-overlay")) setOpen(false);

      // smooth scroll (nav items and in-page #links)
      const navItem = target.closest("[data-scroll-nav]");
      const anchor = (navItem?.querySelector("a") ?? target.closest("a")) as HTMLAnchorElement | null;
      const hash = anchor?.getAttribute("href");
      if (hash && hash.startsWith("#") && hash.length > 1) {
        const section = document.querySelector(hash);
        if (section) {
          e.preventDefault();
          // below xl the fixed top bar covers the page top, so leave room for it
          const offset = window.innerWidth < 1280 ? 72 : 0;
          window.scrollTo({ top: section.getBoundingClientRect().top + window.scrollY - offset, behavior: "smooth" });
        }
      }
    };

    // ---------- scroll-spy ----------
    const onScroll = () => {
      // a section becomes "active" once its top passes this line near the top of the screen
      const line = Math.min(160, window.innerHeight * 0.3);
      let active = SECTION_IDS[0];
      for (const id of SECTION_IDS) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top <= line) active = id;
      }
      const atBottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4;
      if (atBottom) active = SECTION_IDS[SECTION_IDS.length - 1];
      document.querySelectorAll("[data-scroll-nav]").forEach((item) => {
        const href = item.querySelector("a")?.getAttribute("href");
        item.classList.toggle("active", href === `#${active}`);
      });
    };

    document.addEventListener("click", onClick);
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => {
      document.removeEventListener("click", onClick);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  return null;
}