import { useEffect, useRef } from "react";
import { Routes, Route, useLocation } from "react-router-dom";
import Navbar from "./components/Navbar.jsx";
import Footer from "./components/Footer.jsx";
import Home from "./pages/Home.jsx";
import About from "./pages/About.jsx";
import Skills from "./pages/Skills.jsx";
import Projects from "./pages/Projects.jsx";
import Experience from "./pages/Experience.jsx";
import Services from "./pages/Services.jsx";
import Contact from "./pages/Contact.jsx";
import { content, pages } from "./data/content.js";
import { useTheme } from "./hooks.js";

export default function App() {
  const [theme, toggleTheme] = useTheme();
  const { pathname } = useLocation();
  const main = useRef(null);
  const shown = useRef(pathname);

  useEffect(() => {
    const page = pages.find(([to]) => to === pathname && to !== "/");
    document.title = page ? `${page[1]} | ${content.name}` : `${content.name} | ${content.role}`;
    if (shown.current === pathname) return;
    shown.current = pathname;
    // A new page opens at the top, and a screen reader starts at its content.
    window.scrollTo({ top: 0, behavior: "instant" });
    main.current?.focus({ preventScroll: true });
  }, [pathname]);

  return (
    <>
      <a className="skip" href="#main">Skip to content</a>
      <Navbar theme={theme} onToggle={toggleTheme} />
      <main id="main" ref={main} tabIndex={-1}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/skills" element={<Skills />} />
          <Route path="/projects" element={<Projects />} />
          <Route path="/experience" element={<Experience />} />
          <Route path="/services" element={<Services />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="*" element={<Home />} />
        </Routes>
      </main>
      <Footer />
    </>
  );
}
