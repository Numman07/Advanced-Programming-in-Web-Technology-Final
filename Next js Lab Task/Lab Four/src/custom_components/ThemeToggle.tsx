"use client";

import Button from "./Button";

export default function ThemeToggle() {
  function handleToggle() {
    const isDark = document.documentElement.classList.contains("dark");
    if (isDark) {
      document.documentElement.classList.remove("dark");
      localStorage.setItem("theme", "light");
    } else {
      document.documentElement.classList.add("dark");
      localStorage.setItem("theme", "dark");
    }
  }

  return (
    <Button variant="secondary" type="button" onClick={handleToggle}>
      Dark / Light
    </Button>
  );
}
