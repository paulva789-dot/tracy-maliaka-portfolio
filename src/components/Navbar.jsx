import { useEffect, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { content, pages } from "../data/content.js";
import CvButton from "./CvButton.jsx";
import Mark from "./Mark.jsx";

export default function Navbar({ theme, onToggle }) {
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();
  const isDark = theme === "dark";

  useEffect(() => setOpen(false), [pathname]);
  useEffect(() => {
    if (!open) return;
    const close = (e) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", close);
    return () => window.removeEventListener("keydown", close);
  }, [open]);

  return (
    <header className="nav">
      <div className="wrap nav__row">
        <Link to="/" className="logo" onClick={() => setOpen(false)}>
          <Mark />
          {content.name}
        </Link>

        <nav id="menu" className={"nav__links" + (open ? " is-open" : "")} aria-label="Main">
          {pages.map(([to, label]) => (
            <NavLink key={to} to={to} end={to === "/"} onClick={() => setOpen(false)}>
              {label}
            </NavLink>
          ))}
        </nav>

        {content.cvFile && <CvButton className="btn btn--small" />}

        <button type="button" className="round" onClick={onToggle} aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}>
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

        <button
          type="button"
          className="round nav__menu"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          aria-controls="menu"
          onClick={() => setOpen((o) => !o)}
        >
          <svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true">
            <path d={open ? "M6 6l12 12M18 6L6 18" : "M4 8.5h16M4 15.5h16"} />
          </svg>
        </button>
      </div>
    </header>
  );
}
