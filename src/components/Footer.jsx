import { Link } from "react-router-dom";
import { content, pages, socialLinks } from "../data/content.js";

export default function Footer() {
  return (
    <footer className="foot">
      <div className="wrap">
        <p>© {new Date().getFullYear()} {content.name}</p>
        <nav aria-label="Footer">
          {pages.slice(1).map(([to, label]) => (
            <Link key={to} to={to}>{label}</Link>
          ))}
          {socialLinks.map((l) => (
            <a key={l.label} href={l.href} target="_blank" rel="noreferrer">{l.label}</a>
          ))}
        </nav>
      </div>
    </footer>
  );
}
