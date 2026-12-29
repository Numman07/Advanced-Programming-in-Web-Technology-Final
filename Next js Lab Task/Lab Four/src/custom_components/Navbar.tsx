"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import ThemeToggle from "./ThemeToggle";
import Button from "./Button";

export default function Navbar() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);

  function linkClass(path: string) {
    if (pathname === path || (path !== "/" && pathname.startsWith(path))) {
      return "rounded-lg bg-brand-dark px-3 py-1 font-bold text-white hover:bg-blue-900";
    }
    return "rounded-lg px-3 py-1 font-bold text-white hover:bg-brand-dark";
  }

  return (
    <nav className="bg-brand px-4 py-3 sm:px-6 lg:px-8">
      <div className="mx-auto flex max-w-6xl items-center justify-between">
        <span className="text-base font-bold whitespace-nowrap text-white sm:text-lg">Product Dashboard</span>
        <div className="flex items-center gap-3">
          <ThemeToggle />
          <div className="md:hidden">
            <Button
              variant="secondary"
              type="button"
              onClick={() => setMenuOpen(!menuOpen)}
            >
              Menu
            </Button>
          </div>
        </div>
      </div>
      <div
        className={`mx-auto mt-2 max-w-6xl flex-col gap-2 md:mt-3 md:flex md:flex-row md:gap-4 ${
          menuOpen ? "flex" : "hidden"
        }`}
      >
        <Link href="/" className={linkClass("/")} onClick={() => setMenuOpen(false)}>
          Home
        </Link>
        <Link
          href="/products"
          className={linkClass("/products")}
          onClick={() => setMenuOpen(false)}
        >
          Products
        </Link>
        <Link
          href="/about"
          className={linkClass("/about")}
          onClick={() => setMenuOpen(false)}
        >
          About
        </Link>
        <Link
          href="/rendering"
          className={linkClass("/rendering")}
          onClick={() => setMenuOpen(false)}
        >
          Rendering
        </Link>
        <Link
          href="/help"
          className={linkClass("/help")}
          onClick={() => setMenuOpen(false)}
        >
          Help
        </Link>
      </div>
    </nav>
  );
}
