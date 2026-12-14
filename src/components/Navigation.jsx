import { useContext, useEffect, useState } from "react";
import { FaBars, FaMoon, FaSun, FaTimes } from "react-icons/fa";
import { Contextreact } from "../Context";
const links = [["Overview", "overview"], ["Projects", "projects"], ["Experience", "experience"], ["Expertise", "expertise"], ["Stack", "stack"], ["Contact", "contact"]];
export default function Navigation() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("home");
  const [progress, setProgress] = useState(0);
  const { theme, setTheme } = useContext(Contextreact);
  useEffect(() => {
    const update = () => {
      const height = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(height > 0 ? (window.scrollY / height) * 100 : 0);
      const current = ["contact", "stack", "expertise", "experience", "projects", "overview", "home"].find((id) => document.getElementById(id)?.getBoundingClientRect().top <= 160);
      setActive(current || "home");
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);
  return <nav className="site-nav"><span className="scroll-progress" style={{ width: `${progress}%` }} /><a className="brand" href="#home"><span>IA</span><b>Ivin Austan</b></a><button className="mobile-menu" aria-label="Toggle navigation" aria-expanded={open} onClick={() => setOpen(!open)}>{open ? <FaTimes /> : <FaBars />}</button><div className={`nav-links ${open ? "open" : ""}`}>{links.map(([label, id]) => <a className={active === id ? "active" : ""} key={id} href={`#${id}`} onClick={() => setOpen(false)}>{label}</a>)}<button className="theme-toggle" aria-label="Toggle colour theme" onClick={() => setTheme(theme === "dark" ? "light" : "dark")}>{theme === "dark" ? <FaSun /> : <FaMoon />}</button></div></nav>;
}
