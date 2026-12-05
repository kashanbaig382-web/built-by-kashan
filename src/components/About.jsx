
import Reveal from "./Reveal";
import FloatingScene from "./FloatingScene";

const principles = [
  {
    number: "01",
    title: "Creative Thinking",
    description: "Ideas that make brands stand out.",
  },
  {
    number: "02",
    title: "Modern Design",
    description: "Clean visuals with a clear purpose.",
  },
  {
    number: "03",
    title: "Clean Development",
    description: "Responsive and reliable websites.",
  },
  {
    number: "04",
    title: "User Experience",
    description: "Digital experiences built around people.",
  },
];

export default function About() {
  return (
    <section
      id="about"
      className="container-main overflow-hidden py-24 sm:py-32"
    >
      <Reveal>
        {/* Section Header */}
        <div className="grid gap-12 md:grid-cols-[1fr_2fr]">
          <div>
            <p className="section-label text-neutral-400">
              01 / ABOUT
            </p>

            <p className="mt-4 text-xs tracking-widest text-neutral-500">
              THE THINKING BEHIND THE WORK
            </p>
          </div>

          <div>
            <h2 className="max-w-[850px] text-3xl font-medium leading-tight tracking-[-0.055em] sm:text-5xl">
              Good design is not just about how things look.
              It is about how people{" "}
              <span className="serif-text">experience</span> them.
            </h2>

            <div className="mt-10 grid gap-8 sm:grid-cols-2">
              <p className="text-sm leading-8 text-neutral-500">
                Built by Kashan is an independent web design and
                development brand focused on creating meaningful
                digital experiences for modern businesses.
              </p>

              <p className="text-sm leading-8 text-neutral-500">
                From website redesigns to e-commerce experiences,
                every project is approached with creativity,
                clarity and attention to detail.
              </p>
            </div>

            <a href="#contact" className="text-link mt-10 inline-block">
              LET'S WORK TOGETHER ↗
            </a>
          </div>
        </div>
      </Reveal>

      {/* 3D Visual Panel */}
      <Reveal delay={0.15}>
        <div className="relative mt-24 grid min-h-[300px] overflow-hidden rounded-3xl border border-neutral-200 bg-[#f5f5f3] md:grid-cols-2">
          <div className="relative z-10 flex flex-col justify-center p-8 sm:p-12">
            <p className="text-[10px] font-semibold tracking-[0.3em] text-neutral-400">
              THE CREATIVE APPROACH / 001
            </p>

            <h3 className="mt-6 max-w-md text-4xl font-medium leading-tight tracking-[-0.06em] sm:text-5xl">
              Thoughtful ideas.
              <br />
              <span className="serif-text">Meaningful impact.</span>
            </h3>

            <p className="mt-5 max-w-sm text-sm leading-7 text-neutral-500">
              Combining design, technology and strategy to create
              digital experiences that move businesses forward.
            </p>
          </div>

          <div className="relative min-h-[280px]">
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="h-56 w-56 rounded-full bg-white blur-3xl" />
            </div>

            <div className="relative z-10 h-full">
              <FloatingScene />
            </div>

            <span className="absolute bottom-5 right-6 text-[10px] tracking-[0.25em] text-neutral-400">
              DESIGN / TECHNOLOGY
            </span>
          </div>
        </div>
      </Reveal>

      {/* Principles */}
      <div className="mt-24 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {principles.map((item, index) => (
          <Reveal key={item.number} delay={index * 0.08}>
            <div className="group h-full rounded-2xl border border-neutral-200 bg-white p-7 transition-all duration-500 hover:-translate-y-2 hover:border-black hover:shadow-xl hover:shadow-black/[0.05]">
              <p className="text-xs tracking-widest text-neutral-400">
                / {item.number}
              </p>

              <div className="my-10 flex h-10 w-10 items-center justify-center rounded-full border border-neutral-200 transition duration-500 group-hover:rotate-45 group-hover:bg-black group-hover:text-white">
                ↗
              </div>

              <h3 className="text-base font-semibold tracking-tight">
                {item.title}
              </h3>

              <p className="mt-3 text-sm leading-6 text-neutral-500">
                {item.description}
              </p>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
