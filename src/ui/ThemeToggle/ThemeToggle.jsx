import { useState, useEffect } from "react";
import "./ThemeToggle.css";

function ThemeToggle({ className = "" }) {
  const [isDark, setIsDark] = useState(() => {
    const saved = localStorage.getItem("theme");

    if (saved) {
      return saved === "dark";
    }

    return window.matchMedia("(prefers-color-scheme: dark)").matches;
  });

  useEffect(() => {
    document.documentElement.style.colorScheme = isDark ? "dark" : "light";

    if (isDark) {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }

    localStorage.setItem("theme", isDark ? "dark" : "light");
  }, [isDark]);

  return (
    <button
      className={`theme-toggle ${className}`}
      onClick={() => setIsDark((prev) => !prev)}
      aria-label="Toggle theme"
    >
      <span className="theme-toggle-label">
        ○{isDark ? " LIGHT MODE" : " DARK MODE"}
      </span>
    </button>
  );
}

export default ThemeToggle;