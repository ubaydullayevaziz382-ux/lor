"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

export default function SiteLayout({ children }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [darkMode, setDarkMode] = useState(false);
  const [showScrollTop, setShowScrollTop] = useState(false);

  useEffect(() => {
    const storedTheme = window.localStorage.getItem("clinic-theme");
    const prefersDark = window.matchMedia(
      "(prefers-color-scheme: dark)",
    ).matches;
    const shouldUseDark = storedTheme ? storedTheme === "dark" : prefersDark;
    setDarkMode(shouldUseDark);
    document.documentElement.classList.toggle("dark", shouldUseDark);
  }, []);

  useEffect(() => {
    const handleScroll = () => setShowScrollTop(window.scrollY > 320);
    handleScroll();
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const toggleTheme = () => {
    const next = !darkMode;
    setDarkMode(next);
    document.documentElement.classList.toggle("dark", next);
    window.localStorage.setItem("clinic-theme", next ? "dark" : "light");
  };

  const navLinks = [
    { href: "/", label: "Home" },
    { href: "/doctors", label: "Doctors" },
    { href: "/departments", label: "Departments" },
    { href: "/services", label: "Services" },
    { href: "/appointment", label: "Appointment" },
    { href: "/about", label: "About" },
    { href: "/contact", label: "Contact" },
  ];

  return (
    <div className="min-h-screen bg-linear-to-br from-sky-50 via-white to-slate-100 text-slate-800 transition-colors dark:from-slate-950 dark:via-slate-900 dark:to-slate-950 dark:text-slate-100">
      <header className="sticky top-0 z-40 border-b border-slate-200/70 bg-white/80 backdrop-blur-xl dark:border-slate-800 dark:bg-slate-950/80">
        <nav className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
          <Link href="/" className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-linear-to-br from-sky-600 to-cyan-500 text-lg font-semibold text-white shadow-lg shadow-sky-200 dark:shadow-sky-900/50">
              ✚
            </div>
            <div>
              <p className="text-lg font-semibold tracking-tight">
                Northstar Clinic
              </p>
              <p className="text-sm text-slate-500 dark:text-slate-400">
                Modern Care, Trusted Results
              </p>
            </div>
          </Link>

          <div className="hidden items-center gap-6 lg:flex">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-sm font-medium text-slate-600 transition hover:text-sky-600 dark:text-slate-300"
              >
                {link.label}
              </Link>
            ))}
            <Link
              href="/appointment"
              className="rounded-full bg-sky-600 px-4 py-2 text-sm font-semibold text-white shadow-lg shadow-sky-200 transition hover:bg-sky-700 dark:shadow-sky-900/40"
            >
              Book Now
            </Link>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={toggleTheme}
              className="rounded-full border border-slate-200 bg-white p-2 text-slate-600 shadow-sm transition hover:border-sky-400 hover:text-sky-600 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300"
              aria-label="Toggle theme"
            >
              {darkMode ? "☀️" : "🌙"}
            </button>
            <button
              type="button"
              onClick={() => setMenuOpen((value) => !value)}
              className="rounded-full border border-slate-200 bg-white p-2 text-slate-600 shadow-sm lg:hidden dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300"
              aria-label="Toggle menu"
            >
              ☰
            </button>
          </div>
        </nav>

        {menuOpen && (
          <div className="border-t border-slate-200 bg-white/95 px-4 py-4 shadow-lg dark:border-slate-800 dark:bg-slate-950/95 lg:hidden">
            <div className="flex flex-col gap-3">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="rounded-2xl px-3 py-2 text-sm font-medium text-slate-600 transition hover:bg-sky-50 hover:text-sky-700 dark:text-slate-300 dark:hover:bg-slate-800"
                  onClick={() => setMenuOpen(false)}
                >
                  {link.label}
                </Link>
              ))}
            </div>
          </div>
        )}
      </header>

      <main>{children}</main>

      <footer className="border-t border-slate-200 bg-white/80 px-4 py-10 backdrop-blur dark:border-slate-800 dark:bg-slate-950/80">
        <div className="mx-auto grid max-w-7xl gap-8 px-2 md:grid-cols-3 lg:grid-cols-4">
          <div>
            <p className="text-lg font-semibold">Northstar Clinic</p>
            <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">
              Compassionate healthcare with advanced diagnostics, premium care,
              and a welcoming environment.
            </p>
          </div>
          <div>
            <p className="font-semibold">Quick Links</p>
            <ul className="mt-3 space-y-2 text-sm text-slate-600 dark:text-slate-400">
              <li>
                <Link href="/doctors">Doctors</Link>
              </li>
              <li>
                <Link href="/departments">Departments</Link>
              </li>
              <li>
                <Link href="/appointment">Appointments</Link>
              </li>
              <li>
                <Link href="/admin">Admin</Link>
              </li>
            </ul>
          </div>
          <div>
            <p className="font-semibold">Departments</p>
            <ul className="mt-3 space-y-2 text-sm text-slate-600 dark:text-slate-400">
              <li>Cardiology</li>
              <li>Dentistry</li>
              <li>Neurology</li>
            </ul>
          </div>
          <div>
            <p className="font-semibold">Contact</p>
            <ul className="mt-3 space-y-2 text-sm text-slate-600 dark:text-slate-400">
              <li>+1 (800) 555-0142</li>
              <li>care@northstarclinic.com</li>
              <li>221 Harbor Avenue, Seattle</li>
            </ul>
          </div>
        </div>
        <div className="mx-auto mt-8 flex max-w-7xl flex-col items-center justify-between gap-3 border-t border-slate-200 px-2 pt-6 text-sm text-slate-500 dark:border-slate-800 dark:text-slate-400 md:flex-row">
          <p>© 2026 Northstar Clinic. All rights reserved.</p>
          <div className="flex gap-3">
            <a href="#" className="transition hover:text-sky-600">
              Instagram
            </a>
            <a href="#" className="transition hover:text-sky-600">
              LinkedIn
            </a>
            <a href="#" className="transition hover:text-sky-600">
              X
            </a>
          </div>
        </div>
      </footer>

      {showScrollTop && (
        <button
          type="button"
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          className="fixed bottom-5 right-5 rounded-full bg-sky-600 px-4 py-3 text-sm font-semibold text-white shadow-xl shadow-sky-200 transition hover:bg-sky-700 dark:shadow-sky-900/40"
        >
          ↑ Top
        </button>
      )}
    </div>
  );
}
