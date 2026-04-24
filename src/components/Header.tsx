"use client";

import Link from "next/link";
import { useState } from "react";

const NAV_ITEMS = [
  { href: "/", label: "Home" },
  { href: "/climate-change", label: "Climate Change" },
  { href: "/municipalities", label: "Municipalities" },
  { href: "/sectors", label: "Sectors" },
  { href: "/resources", label: "Resources" },
];

export default function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="site-header">
      {/* Utility bar */}
      <div className="border-b border-white/10">
        <div className="container-page">
          <div className="flex items-center justify-between py-1.5 text-[0.7rem] text-white/55 tracking-wide">
            <span className="uppercase tracking-[0.1em]">
              Local Government Climate Change Support Programme
            </span>
            <span className="hidden sm:inline uppercase tracking-[0.1em]">
              Department of Forestry, Fisheries &amp; the Environment
            </span>
          </div>
        </div>
      </div>

      <div className="container-page">
        <div className="flex items-center justify-between py-4">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-3 group">
            <span className="w-11 h-11 flex items-center justify-center rounded-sm bg-gold/10 border border-gold/40 text-gold transition-colors group-hover:bg-gold/15">
              <svg viewBox="0 0 56 56" className="w-7 h-7" aria-hidden="true">
                <path
                  d="M12 42 Q20 38 24 32 Q28 22 34 22 Q40 22 44 30"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <path
                  d="M34 22 Q34 16 29 14 Q34 13 37 16 Q40 19 38 24"
                  fill="currentColor"
                  opacity="0.9"
                />
                <circle cx="44" cy="14" r="2.5" fill="currentColor" />
              </svg>
            </span>
            <div className="leading-none">
              <div className="text-white font-serif font-semibold text-lg tracking-tight">
                Let&apos;s Respond
              </div>
              <div className="text-white/55 text-[0.68rem] font-sans mt-1 tracking-[0.18em] uppercase">
                Climate Change Toolkit
              </div>
            </div>
          </Link>

          {/* Mobile menu button */}
          <button
            className="md:hidden text-white/85 hover:text-gold p-1"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-expanded={mobileMenuOpen}
            aria-label="Toggle navigation"
          >
            <svg
              className="w-6 h-6"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={1.5}
                d={
                  mobileMenuOpen
                    ? "M6 18L18 6M6 6l12 12"
                    : "M4 6h16M4 12h16M4 18h16"
                }
              />
            </svg>
          </button>

          {/* Desktop nav */}
          <nav className="hidden md:block">
            <ul className="flex items-center gap-0">
              {NAV_ITEMS.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className="block px-4 py-3 text-sm">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        {/* Mobile nav */}
        {mobileMenuOpen && (
          <nav className="md:hidden pb-4 border-t border-white/10 mt-1 pt-3">
            <ul className="flex flex-col gap-0.5">
              {NAV_ITEMS.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="block px-3 py-2.5 text-sm rounded hover:bg-white/10"
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        )}
      </div>
    </header>
  );
}
