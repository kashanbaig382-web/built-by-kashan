import Reveal from "./Reveal";
const steps = [
  {
    number: "01",
    title: "Discover",
    description:
      "We understand your business, goals, audience and project requirements.",
  },
  {
    number: "02",
    title: "Design",
    description:
      "We develop a thoughtful visual direction focused on usability and brand identity.",
  },
  {
    number: "03",
    title: "Develop",
    description:
      "We turn the approved design into a responsive and functional website.",
  },
  {
    number: "04",
    title: "Deliver",
    description:
      "We test, refine and prepare your website for its launch.",
  },
];

export default function Process() {
  return (
    <Reveal>
    <section className="bg-black py-24 text-white sm:py-32">
      <div className="container-main">

        <p className="section-label text-neutral-500">
          04 / OUR APPROACH
        </p>

        <div className="mt-10 grid gap-10 md:grid-cols-2 md:items-end">
          <h2 className="text-5xl font-bold leading-[0.95] tracking-[-0.075em] sm:text-7xl">
            GOOD WORK
            <br />
            STARTS WITH
            <br />
            A GOOD
            <br />
            <span className="serif-text font-normal">process.</span>
          </h2>

          <p className="max-w-[340px] text-sm leading-8 text-neutral-400 md:justify-self-end">
            Every successful digital experience starts with
            a clear direction, thoughtful planning and
            attention to detail.
          </p>
        </div>

        <div className="mt-20 grid gap-0 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map((step) => (
            <article
              key={step.number}
              className="border-t border-white/20 py-8 pr-7"
            >
              <p className="section-label text-neutral-500">
                / {step.number}
              </p>

              <h3 className="mt-10 text-2xl font-semibold tracking-tight">
                {step.title}
              </h3>

              <p className="mt-5 text-sm leading-7 text-neutral-400">
                {step.description}
              </p>
            </article>
          ))}
        </div>

      </div>
    </section>
    </Reveal>
  );
}
