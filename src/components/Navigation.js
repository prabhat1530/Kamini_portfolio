"use client";

import { useEffect, useState } from "react";
import gsap from "gsap";

export default function Navigation() {
  const [theme, setTheme] = useState("light");

  useEffect(() => {
    // Check initial theme from document
    const currentTheme = document.documentElement.getAttribute("data-theme");
    if (currentTheme) setTheme(currentTheme);
  }, []);

  const toggleTheme = () => {
    const newTheme = theme === "light" ? "dark" : "light";
    setTheme(newTheme);
    document.documentElement.setAttribute("data-theme", newTheme);
  };

  return (
    <nav
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        width: "100%",
        padding: "2rem 4vw",
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        zIndex: 100,
        mixBlendMode: "difference",
        color: "#fff", // Forced white for difference blend mode
      }}
    >
      <div style={{ fontSize: "1.2rem", fontWeight: "500", letterSpacing: "0.1em" }}>
        KAAMINI SINGH
      </div>
      
      <div style={{ display: "flex", gap: "2rem", alignItems: "center", fontSize: "0.85rem", letterSpacing: "0.15em", textTransform: "uppercase" }}>
        <a href="#collections" className="hoverable">Collections</a>
        <a href="#process" className="hoverable">Process</a>
        <a href="#about" className="hoverable">About</a>
        <a href="#contact" className="hoverable">Contact</a>
        <button onClick={toggleTheme} className="hoverable" style={{ marginLeft: "1rem" }}>
          {theme === "light" ? "☾" : "☼"}
        </button>
      </div>
    </nav>
  );
}
