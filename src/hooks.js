import { useEffect, useRef, useState } from "react";

const saved = () => {
  try {
    const t = localStorage.getItem("theme");
    return t === "light" || t === "dark" ? t : null;
  } catch {
    return null;
  }
};

/** True when the visitor asked their system for less motion. */
export const still = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/** The visitor's choice; until they choose, the system's theme, also when that changes. */
export function useTheme() {
  const [theme, setTheme] = useState(() => (document.documentElement.className === "dark" ? "dark" : "light"));

  useEffect(() => {
    document.documentElement.className = theme;
  }, [theme]);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-color-scheme: dark)");
    const follow = () => !saved() && setTheme(mq.matches ? "dark" : "light");
    mq.addEventListener("change", follow);
    return () => mq.removeEventListener("change", follow);
  }, []);

  const toggle = () => {
    const next = theme === "dark" ? "light" : "dark";
    setTheme(next);
    try {
      localStorage.setItem("theme", next);
    } catch {
      /* private mode: the choice lasts until the page closes */
    }
  };
  return [theme, toggle];
}

/** True from the first moment the element is on screen. */
export function useSeen() {
  const ref = useRef(null);
  const [seen, setSeen] = useState(false);
  useEffect(() => {
    if (!("IntersectionObserver" in window)) return setSeen(true);
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      setSeen(true);
      io.disconnect();
    }, { threshold: 0.15 });
    io.observe(ref.current);
    return () => io.disconnect();
  }, []);
  return [ref, seen];
}
