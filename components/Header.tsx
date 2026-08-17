"use client";

import Link from "next/link";
import { useState } from "react";
import { ChevronDown, Menu, X, ArrowUpRight } from "lucide-react";

type NavLink = { label: string; href: string };

type NavItem =
  | { label: string; href: string; children?: never }
  | { label: string; href?: never; children: NavLink[] };

const navItems: NavItem[] = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  {
    label: "Services",
    children: [
      { label: "Wellness Planning", href: "/services/wellness" },
      { label: "Nutrition Guidance", href: "/services/nutrition" },
      { label: "Fitness Coaching", href: "/services/fitness" },
      { label: "Personal Consultation", href: "/services/consultation" },
    ],
  },
  { label: "How It Works", href: "/how-it-works" },
  {
    label: "Insights",
    children: [
      { label: "Articles", href: "/insights/articles" },
      { label: "Wellness Guides", href: "/insights/guides" },
      { label: "Blog", href: "/insights/blog" },
    ],
  },
];

const Header = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [openSection, setOpenSection] = useState<string | null>(null);

  const closeMenu = () => {
    setMenuOpen(false);
    setOpenSection(null);
  };

  return (
    <header className="sticky top-0 z-50 border-b border-slate-800 bg-slate-950/95 backdrop-blur">
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">

        {/* Logo */}
        <Link
          href="/"
          onClick={closeMenu}
          className="flex shrink-0 items-center gap-2 rounded-lg focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-lime-400"
        >
          <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-lime-400 font-bold text-slate-950">
            V
          </span>

          <span className="text-xl font-bold text-white">
            Vita<span className="text-lime-400">Flow</span>
          </span>
        </Link>

        {/* Desktop Menu */}
        <nav className="hidden items-center gap-7 lg:flex">
          {navItems.map((item) =>
            item.children ? (
              // Opens on hover and on keyboard focus, so it works without a mouse.
              <div key={item.label} className="group relative">
                <button
                  type="button"
                  className="flex items-center gap-1 text-sm text-slate-300 transition hover:text-white group-focus-within:text-white"
                >
                  {item.label}
                  <ChevronDown className="h-4 w-4 transition group-hover:rotate-180 group-focus-within:rotate-180" />
                </button>

                <div className="invisible absolute left-0 top-full pt-3 opacity-0 transition group-focus-within:visible group-focus-within:opacity-100 group-hover:visible group-hover:opacity-100">
                  <div className="w-56 rounded-xl border border-slate-800 bg-slate-900 p-2 shadow-xl">
                    {item.children.map((child) => (
                      <Link
                        key={child.href}
                        href={child.href}
                        className="block rounded-lg px-4 py-2.5 text-sm text-slate-300 transition hover:bg-slate-800 hover:text-white focus-visible:bg-slate-800 focus-visible:text-white focus-visible:outline-none"
                      >
                        {child.label}
                      </Link>
                    ))}
                  </div>
                </div>
              </div>
            ) : (
              <Link
                key={item.href}
                href={item.href}
                className="text-sm text-slate-300 transition hover:text-white focus-visible:text-white"
              >
                {item.label}
              </Link>
            )
          )}
        </nav>

        {/* Right Side */}
        <div className="hidden shrink-0 items-center gap-3 lg:flex">
          <Link
            href="/login"
            className="px-3 py-2 text-sm text-slate-300 transition hover:text-white"
          >
            Sign In
          </Link>

          <Link
            href="/consultation"
            className="flex items-center gap-2 rounded-full bg-lime-400 px-5 py-2.5 text-sm font-semibold text-slate-950 transition hover:bg-lime-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-lime-400"
          >
            Book Consultation
            <ArrowUpRight className="h-4 w-4" />
          </Link>
        </div>

        {/* Mobile Button */}
        <button
          type="button"
          onClick={() => setMenuOpen((open) => !open)}
          aria-expanded={menuOpen}
          aria-controls="mobile-menu"
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-slate-800 text-slate-300 transition hover:text-white lg:hidden"
        >
          {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <div
          id="mobile-menu"
          className="max-h-[calc(100dvh-5rem)] overflow-y-auto border-t border-slate-800 bg-slate-950 px-4 py-4 lg:hidden"
        >
          <nav className="flex flex-col">
            {navItems.map((item) =>
              item.children ? (
                <div key={item.label}>
                  <button
                    type="button"
                    onClick={() =>
                      setOpenSection((current) =>
                        current === item.label ? null : item.label
                      )
                    }
                    aria-expanded={openSection === item.label}
                    className="flex w-full items-center justify-between border-b border-slate-900 py-3 text-sm text-slate-300"
                  >
                    {item.label}
                    <ChevronDown
                      className={`h-4 w-4 transition ${
                        openSection === item.label ? "rotate-180" : ""
                      }`}
                    />
                  </button>

                  {openSection === item.label && (
                    <div className="border-b border-slate-900 bg-slate-900/50 px-3 py-1">
                      {item.children.map((child) => (
                        <Link
                          key={child.href}
                          href={child.href}
                          onClick={closeMenu}
                          className="block py-2.5 text-sm text-slate-400 transition hover:text-white"
                        >
                          {child.label}
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              ) : (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={closeMenu}
                  className="border-b border-slate-900 py-3 text-sm text-slate-300 transition hover:text-white"
                >
                  {item.label}
                </Link>
              )
            )}

            <div className="mt-4 flex flex-col gap-3">
              <Link
                href="/login"
                onClick={closeMenu}
                className="rounded-lg border border-slate-800 py-3 text-center text-sm text-slate-300"
              >
                Sign In
              </Link>

              <Link
                href="/consultation"
                onClick={closeMenu}
                className="flex items-center justify-center gap-2 rounded-full bg-lime-400 py-3 text-sm font-semibold text-slate-950"
              >
                Book Consultation
                <ArrowUpRight className="h-4 w-4" />
              </Link>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
};

export default Header;
