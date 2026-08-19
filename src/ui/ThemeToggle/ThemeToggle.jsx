import { useEffect, useState } from "react";
import "./ThemeToggle.css";

function ThemeToggle() {
  const [isDark, setIsDark] = useState(() => {
    const savedTheme = localStorage.getItem("theme");

    if (savedTheme === "dark") {
      return true;
    }

    if (savedTheme === "light") {
      return false;
    }

    return window.matchMedia("(prefers-color-scheme: dark)").matches;
  });

  useEffect(() => {
    const root = document.documentElement;

    root.classList.remove("light", "dark");
    root.classList.add(isDark ? "dark" : "light");

    root.style.colorScheme = isDark ? "dark" : "light";

    localStorage.setItem("theme", isDark ? "dark" : "light");
  }, [isDark]);

  return (
    <button
      className="theme-toggle"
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