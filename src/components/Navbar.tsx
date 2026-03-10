"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useTheme } from "next-themes";
import { useState } from "react";
import { Menu, X, Sun, Moon, Search } from "lucide-react";

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/explore", label: "Explore" },
  { href: "/gallery", label: "Gallery" },
  { href: "/blog", label: "Stories" },
  { href: "/map", label: "Map" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

export default function Navbar() {
  const pathname = usePathname();
  const { theme, setTheme } = useTheme();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 w-full border-b border-earth-brown/10 dark:border-gray-700 bg-earth-cream/95 dark:bg-gray-900/95 backdrop-blur supports-[backdrop-filter]:bg-earth-cream/80 dark:supports-[backdrop-filter]:bg-gray-900/80">
      <div className="container mx-auto px-4 flex h-16 items-center justify-between">
        <Link href="/" className="flex items-center gap-2 shrink-0" onClick={() => setMobileOpen(false)}>
          <div className="relative w-10 h-10 rounded-full overflow-hidden bg-earth-terracotta flex items-center justify-center">
            <span className="text-white font-bold text-lg">POV</span>
          </div>
          <span className="font-semibold text-earth-brown dark:text-earth-stone hidden sm:inline">POV Nepal</span>
        </Link>

        <nav className="hidden md:flex items-center gap-1">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={`px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                pathname === link.href
                  ? "text-earth-terracotta dark:text-earth-sky bg-earth-brown/10 dark:bg-gray-800"
                  : "text-gray-700 dark:text-gray-300 hover:text-earth-terracotta dark:hover:text-earth-sky hover:bg-earth-brown/5"
              }`}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <Link
            href="/search"
            className="p-2 rounded-lg text-gray-600 dark:text-gray-400 hover:bg-earth-brown/10 dark:hover:bg-gray-800"
            aria-label="Search"
          >
            <Search className="w-5 h-5" />
          </Link>
          <button
            onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
            className="p-2 rounded-lg text-gray-600 dark:text-gray-400 hover:bg-earth-brown/10 dark:hover:bg-gray-800"
            aria-label="Toggle theme"
          >
            <Sun className="w-5 h-5 dark:hidden" />
            <Moon className="w-5 h-5 hidden dark:block" />
          </button>
          <button
            className="md:hidden p-2 rounded-lg text-gray-600 dark:text-gray-400 hover:bg-earth-brown/10"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Menu"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="md:hidden border-t border-earth-brown/10 dark:border-gray-700 bg-earth-cream dark:bg-gray-900">
          <nav className="container mx-auto px-4 py-4 flex flex-col gap-1">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className={`px-4 py-3 rounded-lg font-medium ${
                  pathname === link.href
                    ? "text-earth-terracotta bg-earth-brown/10"
                    : "text-gray-700 dark:text-gray-300 hover:bg-earth-brown/5"
                }`}
              >
                {link.label}
              </Link>
            ))}
          </nav>
        </div>
      )}
    </header>
  );
}
