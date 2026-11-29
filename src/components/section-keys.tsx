"use client";

import { useEffect } from "react";
import { useReducedMotion } from "motion/react";

// vim-style section navigation: j/n → next section, k/p → previous.
// Skips keystrokes when the user is typing in a form field. The section
// order mirrors the nav (blogs excluded while it has no posts).
const order = [
  "about",
  "works",
  "experience",
  "skills",
  "cp",
  "education",
  "contact",
];

export function SectionKeys() {
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    function jump(delta: number) {
      const ids = order.filter((id) => document.getElementById(id));
      const current = ids.findIndex((id) => {
        const el = document.getElementById(id);
        if (!el) return false;
        const rect = el.getBoundingClientRect();
        return rect.top > -10 && rect.top <= window.innerHeight / 2;
      });
      const target = ids[Math.min(Math.max(current + delta, 0), ids.length - 1)];
      document.getElementById(target)?.scrollIntoView({
        behavior: reduceMotion ? "auto" : "smooth",
        block: "start",
      });
    }

    function onKey(e: KeyboardEvent) {
      const target = e.target as HTMLElement | null;
      if (
        target &&
        (target.tagName === "INPUT" ||
          target.tagName === "TEXTAREA" ||
          target.tagName === "SELECT" ||
          target.isContentEditable)
      ) {
        return;
      }
      if (e.metaKey || e.ctrlKey || e.altKey) return;
      if (e.key === "j" || e.key === "n") {
        e.preventDefault();
        jump(1);
      } else if (e.key === "k" || e.key === "p") {
        e.preventDefault();
        jump(-1);
      }
    }

    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [reduceMotion]);

  return null;
}
