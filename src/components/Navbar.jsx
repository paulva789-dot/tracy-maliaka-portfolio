import { useEffect, useRef, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { content, pages, socialLinks } from "../data/content.js";
import CvButton from "./CvButton.jsx";
import Mark from "./Mark.jsx";

/** How many things each page holds. The menu draws one dot for each. */
const COUNT = {
  "/": 1,
  "/about": content.facts.length,
  "/skills": content.skills.length,
  "/projects": content.projects.length,
  "/experience": content.experience.length,
  "/services": content.services.length,
  "/contact": 1 + socialLinks.length,
};

/** A small, fixed disorder, so the same dot is always out of line in the same way. */
const jitter = (row, i, salt) => {
  const x = Math.sin(row * 12.99 + i * 78.23 + salt * 37.72) * 43758.55;
  return ((x - Math.floor(x)) * 2 - 1).toFixed(2);
};

function Dots({ row, n }) {
  return (
    <span className="tally" aria-hidden="true">
      {Array.from({ length: n }, (_, i) => (
        <i key={i} style={{ "--k": i, "--dx": jitter(row, i, 1), "--dy": jitter(row, i, 2) }} />
      ))}
    </span>
  );
}

/**
 * The menu is a chart: page names on the axis, one dot for each thing on the page. The dots lie
 * loose and fall into line for the open page and the one you point at. It stands at the left side on
 * wide screens and fills the screen behind a Menu button on small ones.
 */
export default function Navbar({ theme, onToggle }) {
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();
  const button = useRef(null);
  const isDark = theme === "dark";

  useEffect(() => setOpen(false), [pathname]);
  useEffect(() => {
    if (!open) return;
    const close = (e) => {
      if (e.key !== "Escape") return;
      setOpen(false);
      button.current?.focus();
    };
    window.addEventListener("keydown", close);
    return () => window.removeEventListener("keydown", close);
  }, [open]);

  const leave = (e) => {
    if (e.relatedTarget && !e.currentTarget.contains(e.relatedTarget)) setOpen(false);
  };

  return (
    <header className={"nav" + (open ? " is-open" : "")} onBlur={leave}>
      <div className="nav__bar">
        <Link to="/" className="logo" onClick={() => setOpen(false)}>
          <Mark />
          {content.name}
        </Link>

        <button type="button" className="round nav__theme" onClick={onToggle} aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}>
          <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true">
            {isDark ? (
              <>
                <circle cx="12" cy="12" r="4.2" />
                <path d="M12 2.5v2M12 19.5v2M5.3 5.3l1.4 1.4M17.3 17.3l1.4 1.4M2.5 12h2M19.5 12h2M5.3 18.7l1.4-1.4M17.3 6.7l1.4-1.4" />
              </>
            ) : (
              <path d="M20.5 13.2A8.5 8.5 0 1 1 10.8 3.5a6.7 6.7 0 0 0 9.7 9.7z" />
            )}
          </svg>
        </button>

        <button ref={button} type="button" className="nav__menu" aria-expanded={open} aria-controls="menu" onClick={() => setOpen((o) => !o)}>
          {/* Loose dots; when the menu opens they fall into place as a cross. */}
          <span className="nav__dots" aria-hidden="true">
            <i /><i /><i /><i /><i />
          </span>
          {open ? "Close" : "Menu"}
        </button>
      </div>

      <nav id="menu" className="nav__chart" aria-label="Main">
        <ul>
          {pages.map(([to, label], row) => (
            <li key={to}>
              <NavLink to={to} end={to === "/"} onClick={() => setOpen(false)}>
                <span>{label}</span>
                <Dots row={row} n={COUNT[to]} />
              </NavLink>
            </li>
          ))}
        </ul>
        <p>One dot for each thing on the page.</p>
        {content.cvFile && <CvButton className="btn btn--small" />}
      </nav>
    </header>
  );
}
