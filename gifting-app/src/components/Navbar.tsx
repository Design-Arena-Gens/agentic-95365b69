"use client";

import Link from "next/link";
import { useState } from "react";

const navLinks = [
  { label: "Curations", href: "#collections" },
  { label: "Experiences", href: "#experiences" },
  { label: "Testimonials", href: "#testimonials" },
  { label: "Concierge", href: "#concierge" },
];

export function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-30 border-b border-white/10 bg-slate-950/70 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-5">
        <Link href="#hero" className="flex items-center gap-3">
          <div className="rounded-full bg-gradient-to-br from-rose-400 via-violet-500 to-sky-500 p-[2px]">
            <span className="block rounded-full bg-slate-950 px-4 py-1.5 text-sm font-semibold uppercase tracking-[0.35em] text-slate-100">
              Gifted
            </span>
          </div>
        </Link>

        <nav className="hidden items-center gap-10 text-sm font-medium text-slate-200 md:flex">
          {navLinks.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="transition hover:text-white"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="hidden items-center gap-4 md:flex">
          <a
            href="#gift-finder"
            className="rounded-full border border-white/20 px-4 py-2 text-sm font-semibold text-slate-200 transition hover:border-white hover:text-white"
          >
            Explore Gifts
          </a>
          <a
            href="#concierge"
            className="rounded-full bg-gradient-to-r from-rose-500 via-fuchsia-500 to-indigo-500 px-5 py-2 text-sm font-semibold text-white shadow-lg shadow-rose-500/30 transition hover:shadow-rose-500/45"
          >
            Book Concierge
          </a>
        </div>

        <button
          type="button"
          aria-label="Toggle menu"
          className="flex flex-col items-end gap-[6px] md:hidden"
          onClick={() => setIsMenuOpen((prev) => !prev)}
        >
          <span className="block h-0.5 w-6 bg-white"></span>
          <span className="block h-0.5 w-5 bg-white"></span>
          <span className="block h-0.5 w-6 bg-white"></span>
        </button>
      </div>
      {isMenuOpen && (
        <div className="border-t border-white/10 bg-slate-950/95 px-6 pb-6 md:hidden">
          <nav className="flex flex-col gap-4 pt-4 text-sm font-semibold text-slate-200">
            {navLinks.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="rounded-md px-3 py-2 transition hover:bg-white/10 hover:text-white"
                onClick={() => setIsMenuOpen(false)}
              >
                {item.label}
              </a>
            ))}
            <a
              href="#concierge"
              className="rounded-full bg-gradient-to-r from-rose-500 via-fuchsia-500 to-indigo-500 px-5 py-2 text-center text-sm font-semibold text-white"
              onClick={() => setIsMenuOpen(false)}
            >
              Book Concierge
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
