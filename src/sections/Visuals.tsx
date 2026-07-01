import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { SectionLabel } from "../components/SectionLabel";
import { FadeIn } from "../components/FadeIn";

const VISUALS = [
  {
    label: "Valentine · 2024",
    gradient: "from-rose-500/40 via-fuchsia-500/30 to-indigo-500/40",
    text: "Interactive Valentine experience · 40k visitors",
    tag: "Web",
  },
  {
    label: "MakeMyAISite · 2025",
    gradient: "from-emerald-500/40 via-cyan-500/30 to-blue-500/40",
    text: "AI site builder · 6,500+ users",
    tag: "Product",
  },
  {
    label: "Meeeery · 2026",
    gradient: "from-amber-500/40 via-orange-500/30 to-red-500/40",
    text: "Yeezy-style store · motion-heavy",
    tag: "Web",
  },
];

function Mockup({ gradient, label, text, tag }: { gradient: string; label: string; text: string; tag: string }) {
  return (
    <motion.a
      href="#"
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
      className="group block rounded-xl overflow-hidden border border-zinc-800 bg-zinc-900 hover:border-zinc-700 transition-all duration-500"
    >
      <div className={`relative aspect-[16/10] bg-gradient-to-br ${gradient} overflow-hidden`}>
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(255,255,255,0.18),transparent_50%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_80%,rgba(0,0,0,0.3),transparent_50%)]" />

        <div className="absolute inset-0 p-5 flex flex-col justify-between">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-white/40" />
              <span className="w-2 h-2 rounded-full bg-white/40" />
              <span className="w-2 h-2 rounded-full bg-white/40" />
            </div>
            <span className="text-[9px] font-mono uppercase tracking-widest text-white/70 px-2 py-0.5 rounded-full bg-white/10 backdrop-blur-sm border border-white/10">
              {tag}
            </span>
          </div>
          <div>
            <p className="text-[10px] font-mono uppercase tracking-widest text-white/60 mb-1">
              {label}
            </p>
            <p className="text-white text-sm font-medium leading-snug max-w-[85%]">
              {text}
            </p>
          </div>
        </div>

        {/* Hover arrow */}
        <div className="absolute top-3 right-3 w-7 h-7 rounded-full bg-white/10 backdrop-blur-sm border border-white/20 flex items-center justify-center opacity-0 group-hover:opacity-100 translate-y-1 group-hover:translate-y-0 transition-all duration-300">
          <ArrowUpRight className="w-3.5 h-3.5 text-white" strokeWidth={1.5} />
        </div>
      </div>
      <div className="px-4 py-3 flex items-center justify-between text-[10px] font-mono uppercase tracking-widest text-zinc-500">
        <span>View project</span>
        <span className="group-hover:text-indigo-400 transition-colors">→</span>
      </div>
    </motion.a>
  );
}

export function Visuals() {
  return (
    <section className="px-4 sm:px-6 lg:px-8 py-16 sm:py-20 lg:py-24">
      <div className="max-w-3xl mx-auto">
        <FadeIn>
          <div className="mb-6">
            <SectionLabel>Visuals</SectionLabel>
          </div>
        </FadeIn>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 sm:gap-4">
          {VISUALS.map((v) => (
            <Mockup key={v.label} {...v} />
          ))}
        </div>
      </div>
    </section>
  );
}
