import { FadeIn } from "../components/FadeIn";

export function Intro() {
  return (
    <section className="px-4 sm:px-6 lg:px-8 py-16 sm:py-20 lg:py-24">
      <div className="max-w-3xl mx-auto">
        <FadeIn>
          <h3 className="text-xl sm:text-2xl md:text-3xl font-medium text-zinc-100 mb-6 leading-snug">
            Creativity is the actual skill.{" "}
            <span className="text-zinc-500">Tech is just the tool.</span>
          </h3>
        </FadeIn>
        <div className="space-y-5 text-sm sm:text-base text-zinc-400 leading-relaxed max-w-2xl">
          <FadeIn delay={0.1}>
            <p>
              I design interfaces in Figma, build them in React and Next.js,
              and obsess over the way they move.{" "}
              <span className="text-zinc-200">GSAP</span> for cinematic
              sequences, <span className="text-zinc-200">Framer Motion</span>{" "}
              for expressive micro-interactions, and{" "}
              <span className="text-zinc-200">Lenis</span> to keep scrolling
              buttery smooth. Every project is a chance to make the web feel a
              little more alive.
            </p>
          </FadeIn>
          <FadeIn delay={0.2}>
            <p>
              Beyond the code, I care about the full picture: SEO, AEO,
              performance, accessibility. I'm constantly exploring new tools,
              playing with AI, and shipping side projects to stay sharp.
              Self-taught, always learning, and never bored.
            </p>
          </FadeIn>
        </div>

        <FadeIn delay={0.3}>
          <div className="mt-10 grid grid-cols-3 gap-3 sm:gap-4 max-w-2xl">
            <div className="p-4 rounded-xl bg-zinc-900/40 border border-zinc-800/60">
              <div className="font-mono text-xl sm:text-2xl text-zinc-100">
                4+
              </div>
              <div className="font-mono text-[10px] uppercase tracking-widest text-zinc-500 mt-1">
                Years
              </div>
            </div>
            <div className="p-4 rounded-xl bg-zinc-900/40 border border-zinc-800/60">
              <div className="font-mono text-xl sm:text-2xl text-zinc-100">
                40k+
              </div>
              <div className="font-mono text-[10px] uppercase tracking-widest text-zinc-500 mt-1">
                Users reached
              </div>
            </div>
            <div className="p-4 rounded-xl bg-zinc-900/40 border border-zinc-800/60">
              <div className="font-mono text-xl sm:text-2xl text-zinc-100">
                20+
              </div>
              <div className="font-mono text-[10px] uppercase tracking-widest text-zinc-500 mt-1">
                Client sites
              </div>
            </div>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
