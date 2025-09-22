import React, { useState, useEffect } from "react";

export default function ThemeToggle({ onThemeChange }) {
  const [theme, setTheme] = useState(localStorage.getItem("theme") || "dark");

  useEffect(() => {
    document.body.classList.toggle("dark", theme === "dark");
    localStorage.setItem("theme", theme);
    if (onThemeChange) onThemeChange(theme);
  }, [theme, onThemeChange]);

  return (
    <p
      className="theme_toggle"
      onClick={() => setTheme((t) => (t === "dark" ? "light" : "dark"))}
      style={{ cursor: "pointer" }}
    >
      {theme === "dark" ? "🌙 Dark" : "☀️ Light"}
    </p>
  );
}
