
"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  const links = [
    { name: "About", href: "#about" },
    { name: "Services", href: "#services" },
    { name: "Selected Work", href: "#projects" },
  ];

  return (
    <header className="fixed left-0 right-0 top-0 z-50 px-4 pt-4">
      <nav className="mx-auto flex h-[72px] max-w-7xl items-center justify-between rounded-2xl border border-black/10 bg-white/75 px-5 shadow-lg shadow-black/[0.04] backdrop-blur-xl sm:px-8">

        <a
          href="#"
          className="text-lg font-bold tracking-[-0.07em] text-black"
        >
          BUILT BY KASHAN
          <span className="ml-0.5 align-top text-[10px]">®</span>
        </a>

        {/* Desktop navigation */}
        <div className="hidden items-center gap-9 md:flex">
          {links.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="group relative text-xs font-medium text-neutral-500 transition hover:text-black"
            >
              {link.name}
              <span className="absolute -bottom-2 left-0 h-px w-0 bg-black transition-all duration-300 group-hover:w-full" />
            </a>
          ))}
        </div>

        <div className="flex items-center gap-3">
          <a
            href="#contact"
            className="hidden rounded-full bg-black px-6 py-3 text-[11px] font-semibold tracking-wide !text-white transition hover:scale-105 hover:bg-neutral-700 sm:inline-flex"
          >
            LET'S TALK ↗
          </a>

          {/* Mobile menu button */}
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle navigation"
            aria-expanded={menuOpen}
            className="flex h-10 w-10 flex-col items-center justify-center gap-1.5 rounded-full border border-neutral-200 md:hidden"
          >
            <span className={`h-px w-4 bg-black transition ${menuOpen ? "translate-y-[4px] rotate-45" : ""}`} />
            <span className={`h-px w-4 bg-black transition ${menuOpen ? "-translate-y-[1px] -rotate-45" : ""}`} />
          </button>
        </div>
      </nav>

      {/* Mobile dropdown */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.2 }}
            className="mx-auto mt-2 max-w-7xl rounded-2xl border border-black/10 bg-white/95 p-5 shadow-xl backdrop-blur-xl md:hidden"
          >
            <div className="flex flex-col gap-5">
              {links.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={() => setMenuOpen(false)}
                  className="text-sm font-medium text-neutral-700 hover:text-black"
                >
                  {link.name} ↗
                </a>
              ))}

              <a
                href="#contact"
                onClick={() => setMenuOpen(false)}
                className="rounded-full bg-black px-5 py-3 text-center text-xs font-semibold !text-white"
              >
                LET'S TALK ↗
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
