import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Services from "@/components/Services"
import Projects from "@/components/Projects";
import Process from "@/components/Process";
import Footer from "@/components/Footer";
import FloatingScene from "@/components/FloatingScene";
import Reveal from "@/components/Reveal";
import Magnetic from "@/components/Magnetic";



export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <About />
        <Services />
        <Projects />
        <Process />

        <Reveal>
          <section
            id="contact"
            className="container-main py-24 sm:py-36"
          >
            <div className="relative overflow-hidden rounded-[32px] bg-[#111111] px-7 py-16 text-white sm:px-14 sm:py-20">

              {/* Background details */}
              <div className="absolute -right-20 -top-20 h-80 w-80 rounded-full bg-neutral-700/20 blur-[90px]" />

              <div className="relative z-10 grid items-center gap-8 lg:grid-cols-[1.2fr_0.8fr]">

                {/* Text content */}
                <div>
                  <p className="text-[10px] font-semibold tracking-[0.3em] text-neutral-400">
                    05 / START A PROJECT
                  </p>

                  <h2 className="mt-9 text-5xl font-semibold leading-[0.95] tracking-[-0.07em] sm:text-7xl lg:text-[82px]">
                    HAVE A GOOD
                    <br />
                    IDEA?
                    <br />
                    <span className="font-serif font-normal italic">
                      LET'S BUILD IT.
                    </span>
                  </h2>

                  <p className="mt-8 max-w-md text-sm leading-7 text-neutral-400">
                    Have an idea for a website or online store?
                    Let's turn your vision into something meaningful.
                  </p>

                  <div className="mt-10">
                    <Magnetic className="inline-block">
                      <a
                        href="https://www.instagram.com/builtbykashan/"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-block rounded-full bg-white px-8 py-4 text-sm font-semibold !text-black transition hover:bg-neutral-200"
                      >
                        DISCUSS YOUR PROJECT ↗
                      </a>
                    </Magnetic>
                  </div>
                </div>

                {/* 3D visual */}
                <div className="relative min-h-[300px]">
                  <div className="absolute inset-0 rounded-full bg-white/5 blur-3xl" />

                  <div className="relative z-10">
                    <FloatingScene />
                  </div>

                  <p className="absolute bottom-3 right-3 text-[9px] tracking-[0.3em] text-neutral-500">
                    BUILT BY KASHAN / 2026
                  </p>
                </div>
              </div>

              {/* Bottom detail */}
              <div className="relative z-10 mt-14 flex flex-wrap justify-between gap-4 border-t border-white/15 pt-6">
                <span className="text-[10px] tracking-[0.2em] text-neutral-500">
                  LET'S CREATE SOMETHING GREAT.
                </span>

                <span className="text-[10px] tracking-[0.2em] text-neutral-500">
                  AVAILABLE FOR PROJECTS ↗
                </span>
              </div>
            </div>
          </section>
        </Reveal>

      </main>
      <Footer />
    </>
  );
}
