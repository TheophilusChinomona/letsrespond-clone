"use client";

import Link from "next/link";
import { useState } from "react";

export default function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="site-header">
      <div className="max-w-7xl mx-auto px-4">
        {/* Top bar with logo */}
        <div className="flex items-center justify-between py-4">
          <Link href="/" className="flex items-center gap-3">
            <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center">
              <svg viewBox="0 0 40 40" className="w-8 h-8">
                <circle cx="20" cy="20" r="18" fill="#6eba01" />
                <path d="M12 28 Q20 8 28 28" stroke="white" strokeWidth="2.5" fill="none" />
                <path d="M10 22 Q20 14 30 22" stroke="white" strokeWidth="2" fill="none" />
              </svg>
            </div>
            <div>
              <div className="text-white font-heading font-bold text-lg leading-tight">
                Lets Respond
              </div>
              <div className="text-gray-300 text-xs">
                Toolkit
              </div>
            </div>
          </Link>

          {/* Mobile menu button */}
          <button
            className="md:hidden text-white"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={mobileMenuOpen ? "M6 18L18 6M6 6l12 12" : "M4 6h16M4 12h16M4 18h16"} />
            </svg>
          </button>
        </div>

        {/* Navigation */}
        <nav className={`${mobileMenuOpen ? 'block' : 'hidden'} md:block pb-4 md:pb-0`}>
          <ul className="flex flex-col md:flex-row md:items-center gap-1 md:gap-6">
            <li>
              <Link href="/" className="block py-2 md:py-4 hover:text-white transition-colors">
                Home
              </Link>
            </li>
            <li>
              <Link href="/climate-change" className="block py-2 md:py-4 hover:text-white transition-colors">
                Climate Change
              </Link>
            </li>
            <li>
              <Link href="/municipalities" className="block py-2 md:py-4 hover:text-white transition-colors">
                Municipalities
              </Link>
            </li>
            <li>
              <Link href="/sectors" className="block py-2 md:py-4 hover:text-white transition-colors">
                Sectors
              </Link>
            </li>
            <li>
              <Link href="/resources" className="block py-2 md:py-4 hover:text-white transition-colors">
                Resources
              </Link>
            </li>
          </ul>
        </nav>
      </div>
    </header>
  );
}
