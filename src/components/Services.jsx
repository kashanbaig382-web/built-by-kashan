
"use client";

import { motion } from "framer-motion";
import Reveal from "./Reveal";

const services = [
  {
    number: "01",
    title: "Website Redesign",
    subtitle: "GIVE YOUR WEBSITE A NEW LIFE.",
    description:
      "We transform outdated websites into modern, visually engaging and user-friendly digital experiences that make a stronger impression.",
    tags: ["UI/UX", "Responsive Design", "Modern Layouts"],
    symbol: "◈",
    gradient: "from-neutral-100 to-white",
  },
  {
    number: "02",
    title: "Web Development",
    subtitle: "BUILT FOR PERFORMANCE.",
    description:
      "We develop responsive, fast and scalable websites that combine thoughtful design with reliable functionality.",
    tags: ["Next.js", "React", "Business Websites"],
    symbol: "⌘",
    gradient: "from-[#ededed] to-white",
  },
  {
    number: "03",
    title: "Shopify Design",
    subtitle: "BETTER ONLINE SHOPPING.",
    description:
      "We create clean and conversion-focused Shopify storefronts that help e-commerce brands deliver better shopping experiences.",
    tags: ["Shopify", "E-commerce", "Store Design"],
    symbol: "◇",
    gradient: "from-[#e9e9e9] to-white",
  },
];

function ServiceCard({ service, index }) {
  return (
    <Reveal delay={index * 0.12}>
      <motion.article
        whileHover={{ y: -10, rotateX: 3, rotateY: -2 }}
        transition={{ type: "spring", stiffness: 180, damping: 18 }}
        style={{ transformPerspective: 1000 }}
        className="group relative flex h-full flex-col overflow-hidden rounded-3xl border border-neutral-200 bg-white p-7 shadow-sm transition-shadow duration-500 hover:shadow-2xl hover:shadow-black/[0.07] sm:p-9"
      >
        {/* Visual area */}
        <div
          className={`relative mb-9 flex h-48 items-center justify-center overflow-hidden rounded-2xl bg-gradient-to-br ${service.gradient}`}
        >
          <div className="absolute h-36 w-36 rounded-full border border-black/10 transition-transform duration-700 group-hover:scale-125" />

          <div className="absolute h-28 w-28 rounded-full border border-black/10 transition-transform duration-700 group-hover:scale-110" />

          <motion.span
            whileHover={{ rotate: 45, scale: 1.2 }}
            className="relative z-10 text-7xl font-light text-neutral-800"
          >
            {service.symbol}
          </motion.span>

          <span className="absolute bottom-4 right-5 text-[10px] tracking-[0.25em] text-neutral-400">
            SERVICE / {service.number}
          </span>
        </div>

        {/* Card content */}
        <div className="flex flex-1 flex-col">
          <p className="text-[9px] font-semibold tracking-[0.18em] text-neutral-400">
            {service.subtitle}
          </p>

          <div className="mt-3 flex items-start justify-between gap-3">
            <h3 className="text-2xl font-semibold tracking-[-0.06em] sm:text-3xl">
              {service.title}
            </h3>

            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-neutral-200 transition-all duration-300 group-hover:rotate-45 group-hover:bg-black group-hover:text-white">
              ↗
            </span>
          </div>

          <p className="mt-5 text-sm leading-7 text-neutral-500">
            {service.description}
          </p>

          <div className="mt-auto flex flex-wrap gap-2 pt-7">
            {service.tags.map((tag) => (
              <span
                key={tag}
                className="rounded-full border border-neutral-200 px-3 py-2 text-[9px] tracking-wide text-neutral-600"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>
      </motion.article>
    </Reveal>
  );
}

export default function Services() {
  return (
    <section id="services" className="bg-[#f7f7f7] py-24 sm:py-32">
      <div className="container-main">
        <Reveal>
          <div className="mb-16 grid gap-8 md:grid-cols-2 md:items-end">
            <div>
              <p className="section-label text-neutral-400">
                02 / WHAT WE DO
              </p>

              <h2 className="mt-5 text-5xl font-bold tracking-[-0.075em] sm:text-7xl">
                OUR
                <br />
                SERVICES<span className="serif-text">.</span>
              </h2>
            </div>

            <p className="max-w-[360px] text-sm leading-8 text-neutral-500 md:justify-self-end">
              Thoughtful design and development solutions
              for businesses ready to create a stronger
              digital presence.
            </p>
          </div>
        </Reveal>

        {/* Interactive service cards */}
        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {services.map((service, index) => (
            <ServiceCard
              key={service.number}
              service={service}
              index={index}
            />
          ))}
        </div>

        <Reveal>
          <div className="mt-12 flex flex-wrap justify-between gap-4 border-t border-neutral-300 pt-8">
            <p className="text-xs text-neutral-400">
              THREE SERVICES. ONE CREATIVE VISION.
            </p>

            <a href="#contact" className="text-link">
              DISCUSS YOUR PROJECT ↗
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
