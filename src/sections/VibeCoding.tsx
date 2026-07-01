import { motion } from "framer-motion";
import { SectionLabel } from "../components/SectionLabel";
import { FadeIn } from "../components/FadeIn";
import { YearPill, ProjectRow } from "../components/ProjectRow";

const ITEMS = [
  { year: "2026", title: "3D Bag Customizer" },
  { year: "2026", title: "Developer Portfolio" },
  { year: "2026", title: "Glass Creative Site" },
  { year: "2026", title: "Agency Portfolio" },
  { year: "2026", title: "Ethereal 3D Botanical" },
  { year: "2026", title: "Travel Trip Discovery" },
];

// AI art - using CSS gradients with distinct palettes
const AI_ART = [
  { palette: "from-rose-400 via-fuchsia-500 to-indigo-600", seed: "Aurora" },
  { palette: "from-amber-300 via-orange-500 to-rose-600", seed: "Ember" },
  { palette: "from-emerald-400 via-teal-500 to-cyan-700", seed: "Forest" },
  { palette: "from-violet-500 via-purple-600 to-pink-600", seed: "Nebula" },
  { palette: "from-sky-400 via-blue-600 to-indigo-800", seed: "Tide" },
  { palette: "from-lime-400 via-emerald-500 to-teal-700", seed: "Moss" },
  { palette: "from-pink-400 via-rose-500 to-red-700", seed: "Bloom" },
  { palette: "from-yellow-300 via-amber-500 to-orange-700", seed: "Solar" },
];

function AIArtCard({
  palette,
  seed,
  index,
}: {
  palette: string;
  seed: string;
  index: number;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true, margin: "-30px" }}
      transition={{
        duration: 0.6,
        delay: index * 0.05,
        ease: [0.16, 1, 0.3, 1],
      }}
      className="group relative w-36 h-48 sm:w-44 sm:h-60 rounded-xl overflow-hidden shrink-0 cursor-pointer transition-transform duration-500 hover:scale-[1.04]"
    >
      <div className={`absolute inset-0 bg-gradient-to-br ${palette}`} />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_30%,rgba(255,255,255,0.25),transparent_50%)]" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_70%,rgba(0,0,0,0.3),transparent_50%)]" />
      <div className="absolute inset-0 flex items-center justify-center">
        <span className="text-white/90 text-2xl sm:text-3xl font-semibold tracking-tighter mix-blend-overlay transition-transform duration-500 group-hover:scale-110">
          {seed}
        </span>
      </div>

      {/* Hover caption */}
      <div className="absolute inset-x-0 bottom-0 p-3 translate-y-full group-hover:translate-y-0 transition-transform duration-300 bg-gradient-to-t from-black/70 to-transparent">
        <p className="text-[10px] font-mono uppercase tracking-widest text-white/80">
          {seed} · 01
        </p>
        <p className="text-xs text-white/90 mt-0.5">vibe-coded with AI</p>
      </div>

      <div className="absolute inset-0 ring-1 ring-inset ring-white/10 rounded-xl" />
    </motion.div>
  );
}

export function VibeCoding() {
  return (
    <section className="px-4 sm:px-6 lg:px-8 py-16 sm:py-20 lg:py-24">
      <div className="max-w-3xl mx-auto">
        <FadeIn>
          <div className="mb-2">
            <SectionLabel>Vibe Coding</SectionLabel>
          </div>
        </FadeIn>

        <div>
          {ITEMS.map((it, i) => (
            <ProjectRow
              key={it.title}
              index={i}
              left={<YearPill year={it.year} />}
              title={it.title}
              description={null}
            />
          ))}
        </div>

        <FadeIn delay={0.2}>
          <div className="mt-12 -mx-4 sm:-mx-6 lg:-mx-8 overflow-hidden">
            <div className="marquee-track flex gap-3">
              {[...AI_ART, ...AI_ART].map((art, i) => (
                <AIArtCard
                  key={i}
                  {...art}
                  index={i % AI_ART.length}
                />
              ))}
            </div>
          </div>
        </FadeIn>

        <FadeIn delay={0.25}>
          <p className="mt-3 text-[10px] font-mono text-zinc-600 text-center uppercase tracking-widest">
            hover to pause · 8 generative pieces
          </p>
        </FadeIn>
      </div>
    </section>
  );
}
