
"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import Reveal from "./Reveal";

const projects = [
  {
    number: "01",
    name: "Learvix AI",
    category: "AI Education Platform",
    description: "A modern learning experience powered by AI.",
    image: "/images/learvix-ai.jpg",
    url: "https://learvix-ai.vercel.app/",
    type: "EDTECH / AI",
  },
  {
    number: "02",
    name: "Nova Estates",
    category: "Real Estate Website",
    description: "A premium digital presence for real estate.",
    image: "/images/nova-estates.jpg",
    url: "https://nova-estates-ochre.vercel.app/",
    type: "REAL ESTATE",
  },
  {
    number: "03",
    name: "Social Scale Co.",
    category: "Creative Agency Website",
    description: "A modern identity for a digital agency.",
    image: "/images/social-scale-co.jpg",
    url: "https://socialscaleco.vercel.app/",
    type: "CREATIVE AGENCY",
  },
  {
    number: "04",
    name: "TechNova Daily",
    category: "Technology Blog",
    description: "A digital publication focused on technology.",
    image: "/images/technova-daily.png",
    url: "https://technova-daily.vercel.app/",
    type: "TECH / MEDIA",
  },
];

function ProjectCard({ project, index }) {
  return (
    <Reveal delay={index * 0.1}>
      <motion.a
        href={project.url}
        target="_blank"
        rel="noopener noreferrer"
        whileHover={{
          y: -10,
          rotateX: 2,
          rotateY: -2,
        }}
        transition={{ type: "spring", stiffness: 180, damping: 18 }}
        style={{ transformPerspective: 1200 }}
        className="group block"
      >
        {/* Website screenshot */}
        <div className="relative aspect-[4/3] overflow-hidden rounded-2xl border border-neutral-300 bg-white shadow-[0_15px_40px_rgba(0,0,0,0.07)] transition-all duration-500 group-hover:shadow-[0_25px_55px_rgba(0,0,0,0.13)]">
          {/* Browser bar */}
          <div className="absolute left-0 right-0 top-0 z-10 flex h-9 items-center gap-1.5 border-b border-neutral-200 bg-white/90 px-4 backdrop-blur">
            <span className="h-2 w-2 rounded-full bg-neutral-300" />
            <span className="h-2 w-2 rounded-full bg-neutral-300" />
            <span className="h-2 w-2 rounded-full bg-neutral-300" />

            <span className="ml-3 text-[9px] tracking-wider text-neutral-400">
              {project.type}
            </span>
          </div>

          <Image
            src={project.image}
            alt={`${project.name} website preview`}
            fill
            sizes="(max-width: 768px) 100vw, 50vw"
            className="object-cover object-top pt-9 transition-transform duration-700 ease-out group-hover:scale-105"
          />

          {/* Hover overlay */}
          <div className="absolute inset-0 z-20 flex items-center justify-center bg-black/0 transition-all duration-500 group-hover:bg-black/30">
            <span className="translate-y-4 rounded-full bg-white px-6 py-3 text-xs font-semibold text-black opacity-0 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100">
              VISIT WEBSITE ↗
            </span>
          </div>

          <span className="absolute bottom-4 right-4 z-10 rounded-full border border-white/40 bg-white/80 px-3 py-2 text-[9px] tracking-widest text-black backdrop-blur-md">
            {project.number}
          </span>
        </div>

        {/* Project information */}
        <div className="mt-6 flex items-start justify-between gap-4">
          <div>
            <h3 className="text-xl font-bold tracking-tight text-neutral-950 transition-colors group-hover:text-neutral-500 sm:text-2xl">
              {project.name}
            </h3>

            <p className="mt-2 text-sm text-neutral-500">
              {project.category}
            </p>

            <p className="mt-3 text-xs leading-6 text-neutral-400">
              {project.description}
            </p>
          </div>

          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-neutral-200 transition-all duration-300 group-hover:rotate-45 group-hover:bg-black group-hover:text-white">
            ↗
          </span>
        </div>
      </motion.a>
    </Reveal>
  );
}

export default function Projects() {
  return (
    <section id="projects" className="bg-[#f1f1ef] py-24 sm:py-32">
      <div className="container-main">
        <Reveal>
          <div className="mb-16 flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <p className="section-label text-neutral-400">
                03 / SELECTED WORK
              </p>

              <h2 className="editorial-heading mt-5 max-w-2xl">
                DIGITAL WORK.
                <br />
                <span className="serif-text">Real experiences.</span>
              </h2>
            </div>

            <p className="max-w-xs text-sm leading-7 text-neutral-500">
              A selection of websites and digital experiences
              designed and developed with purpose.
            </p>
          </div>
        </Reveal>

        <div className="grid gap-x-8 gap-y-16 md:grid-cols-2">
          {projects.map((project, index) => (
            <ProjectCard
              key={project.number}
              project={project}
              index={index}
            />
          ))}
        </div>

        <Reveal>
          <div className="mt-20 flex flex-wrap items-center justify-between gap-4 border-t border-neutral-200 pt-8">
            <p className="text-xs tracking-widest text-neutral-400">
              MORE PROJECTS COMING SOON
            </p>

            <a href="#contact" className="text-link">
              HAVE A PROJECT IN MIND? ↗
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
