"use client";

import Magnetic from "./Magnetic";

import { motion } from "framer-motion";
import FloatingScene from "./FloatingScene";

export default function Hero() {
  return (
    <section className="relative min-h-[90vh] overflow-hidden bg-white pt-24">
      <div className="container-main relative z-10 mx-auto grid min-h-[85vh] items-center gap-4 py-16 lg:grid-cols-2">

        {/* Left content */}
        <motion.div
          initial={{ opacity: 0, y: 35 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9 }}
          className="relative z-10"
        >
          <p className="mb-7 flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.3em] text-neutral-500">
            <span className="h-2 w-2 rounded-full bg-black" />
            Independent Web Designer & Developer
          </p>

          <h1 className="max-w-3xl text-5xl font-semibold leading-[0.95] tracking-[-0.07em] text-black sm:text-6xl lg:text-[76px] xl:text-[84px]">
            DIGITAL
            <br />
            EXPERIENCES.
            <br />
            <span className="font-serif font-normal italic">
              Built Better.
            </span>
          </h1>

          <p className="mt-8 max-w-md text-base leading-7 text-neutral-500">
            I design and develop premium digital experiences,
            modern websites and Shopify stores that help brands
            stand out and grow.
          </p>

          <div className="mt-10 flex flex-wrap items-center gap-6">
            <Magnetic className="inline-block">
              <a
                href="#projects"
                className="inline-block rounded-full bg-black px-8 py-4 text-sm font-medium !text-white transition hover:bg-neutral-700"
              >
                Explore My Work ↗
              </a>
            </Magnetic>

            <a
              href="#contact"
              className="text-sm font-medium text-black underline underline-offset-8"
            >
              Let's Talk
            </a>
          </div>

          <div className="mt-16 flex gap-12 border-t border-neutral-200 pt-6">
            <div>
              <p className="text-2xl font-semibold">Web</p>
              <p className="mt-1 text-xs uppercase tracking-widest text-neutral-400">
                Development
              </p>
            </div>

            <div>
              <p className="text-2xl font-semibold">3D</p>
              <p className="mt-1 text-xs uppercase tracking-widest text-neutral-400">
                Experiences
              </p>
            </div>

            <div>
              <p className="text-2xl font-semibold">Shopify</p>
              <p className="mt-1 text-xs uppercase tracking-widest text-neutral-400">
                E-commerce
              </p>
            </div>
          </div>
        </motion.div>

        {/* Right 3D scene */}
        <motion.div
          initial={{ opacity: 0, scale: 0.85 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.2, delay: 0.2 }}
          className="relative"
        >
          <div className="absolute left-1/2 top-1/2 h-[330px] w-[330px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-neutral-100 blur-3xl" />


          {/* Decorative floating elements */}
          <div className="absolute right-[12%] top-[12%] h-3 w-3 rounded-full bg-black/80" />

          <div className="absolute bottom-[18%] left-[8%] h-2 w-2 rounded-full bg-neutral-400" />

          <div className="absolute left-[15%] top-[25%] text-[10px] tracking-[0.3em] text-neutral-400">
            BK / 001
          </div>

          <div className="relative z-10">
            <FloatingScene />
          </div>


          <div className="absolute bottom-8 right-0 z-20 hidden rounded-full border border-neutral-200 bg-white/80 px-5 py-3 text-xs tracking-widest text-neutral-500 backdrop-blur-md sm:block">
            INTERACTIVE 3D OBJECT
          </div>
        </motion.div>
      </div>

      <div className="absolute bottom-5 left-1/2 -translate-x-1/2 text-[10px] tracking-[0.35em] text-neutral-400">
        SCROLL TO EXPLORE ↓
      </div>
    </section>
  );
}
