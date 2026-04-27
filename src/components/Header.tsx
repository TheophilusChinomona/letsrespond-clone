"use client";

import Link from "next/link";
import { useState } from "react";

export default function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="site-header">
      {/* Utility bar — small, restrained */}
      <div className="border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 md:px-6">
          <div className="flex items-center justify-between py-1.5 text-xs text-white/60">
            <span>Department of Environmental Affairs &amp; GIZ GmbH</span>
            <span className="hidden sm:inline">
              Republic of South Africa
            </span>
          </div>
        </div>
      </div>

      {/* Main header */}
      <div className="max-w-7xl mx-auto px-4 md:px-6">
        <div className="flex items-center justify-between py-3 md:py-4">
          {/* Logo — editorial feel */}
          <Link href="/" className="flex items-center gap-3 group">
            <div className="w-10 h-10 md:w-11 md:h-11 border-2 border-white/30 rounded flex items-center justify-center group-hover:border-amber transition-colors">
              <svg viewBox="0 0 36 36" className="w-6 h-6" aria-hidden="true">
                <circle cx="18" cy="18" r="16" fill="none" stroke="oklch(0.70 0.14 70)" strokeWidth="1.5" />
                <path d="M11 26 Q18 8 25 26" stroke="oklch(0.70 0.14 70)" strokeWidth="2" fill="none" strokeLinecap="round" />
                <path d="M9 21 Q18 13 27 21" stroke="oklch(0.70 0.14 70)" strokeWidth="1.5" fill="none" strokeLinecap="round" />
              </svg>
            </div>
            <div>
              <div className="text-white font-serif font-bold text-lg leading-none tracking-tight">
                Lets Respond
              </div>
              <div className="text-white/50 text-xs font-sans mt-0.5 tracking-wider uppercase">
                Toolkit
              </div>
            </div>
          </Link>

          {/* Mobile menu button */}
          <button
            className="md:hidden text-white/80 hover:text-white p-1"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-expanded={mobileMenuOpen}
            aria-label="Toggle navigation"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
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
              {[
                { href: "/", label: "Home" },
                { href: "/climate-change", label: "Climate Change" },
                { href: "/municipalities", label: "Municipalities" },
                { href: "/sectors", label: "Sectors" },
                { href: "/resources", label: "Resources" },
              ].map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="block px-4 py-3 text-sm"
                  >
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
              {[
                { href: "/", label: "Home" },
                { href: "/climate-change", label: "Climate Change" },
                { href: "/municipalities", label: "Municipalities" },
                { href: "/sectors", label: "Sectors" },
                { href: "/resources", label: "Resources" },
              ].map((item) => (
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
