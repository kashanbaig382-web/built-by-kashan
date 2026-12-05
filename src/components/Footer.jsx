
"use client";

import { motion } from "framer-motion";

const footerLinks = [
  { name: "About", href: "#about" },
  { name: "Services", href: "#services" },
  { name: "Selected Work", href: "#projects" },
  { name: "Contact", href: "#contact" },
];

export default function Footer() {
  return (
    <footer className="overflow-hidden bg-[#111111] text-white">

      <div className="container-main px-5 py-16 sm:py-20">

        {/* Main footer */}
        <div className="grid gap-14 border-b border-white/15 pb-16 md:grid-cols-2">

          <div>
            <p className="text-[10px] tracking-[0.3em] text-neutral-500">
              INDEPENDENT WEB DESIGNER & DEVELOPER
            </p>

            <h2 className="mt-6 text-4xl font-bold leading-tight tracking-[-0.07em] sm:text-6xl">
              LET'S CREATE
              <br />
              SOMETHING
              <br />
              <span className="font-serif font-normal italic">
                remarkable.
              </span>
            </h2>

            <a
              href="#contact"
              className="mt-9 inline-flex rounded-full bg-white px-7 py-4 text-xs font-semibold !text-black transition hover:scale-105 hover:bg-neutral-200"
            >
              START A PROJECT ↗
            </a>
          </div>

          <div className="grid grid-cols-2 gap-8 md:justify-self-end md:gap-16">

            <div>
              <p className="text-[10px] tracking-[0.25em] text-neutral-500">
                EXPLORE
              </p>

              <div className="mt-7 flex flex-col gap-5">
                {footerLinks.map((link) => (
                  <motion.a
                    key={link.name}
                    href={link.href}
                    whileHover={{ x: 5 }}
                    className="w-fit text-sm text-neutral-300 transition hover:text-white"
                  >
                    {link.name} ↗
                  </motion.a>
                ))}
              </div>
            </div>

            <div>
              <p className="text-[10px] tracking-[0.25em] text-neutral-500">
                CONNECT
              </p>

              <div className="mt-7 flex flex-col gap-5">
                <a
                  href="https://www.instagram.com/builtbykashan/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-fit text-sm text-neutral-300 transition hover:text-white"
                >
                  Instagram ↗
                </a>

                <a
                  href="https://www.facebook.com/profile.php?id=61597120834823"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-fit text-sm text-neutral-300 transition hover:text-white"
                >
                  Facebook ↗
                </a>
              </div>
            </div>

          </div>
        </div>

        {/* Oversized brand identity */}
        <div className="relative overflow-hidden py-12 sm:py-16">
          <p className="select-none whitespace-nowrap text-center text-[12vw] font-bold leading-none tracking-[-0.09em] text-white/[0.07]">
            BUILT BY KASHAN
          </p>

          <a
            href="#"
            className="absolute inset-0 flex items-center justify-center text-xl font-bold tracking-[-0.07em] sm:text-2xl"
          >
            BUILT BY KASHAN<span className="ml-1 text-[10px] align-top">®</span>
          </a>
        </div>

        {/* Bottom footer */}
        <div className="flex flex-col justify-between gap-5 border-t border-white/15 pt-7 text-[9px] tracking-[0.2em] text-neutral-500 sm:flex-row sm:items-center">

          <p>
            © {new Date().getFullYear()} BUILT BY KASHAN. ALL RIGHTS RESERVED.
          </p>

          <p className="text-neutral-400">
            DESIGNED WITH INTENTION.
          </p>

          <a
            href="#"
            className="w-fit text-white transition hover:text-neutral-400"
          >
            BACK TO TOP ↑
          </a>

        </div>

      </div>
    </footer>
  );
}
