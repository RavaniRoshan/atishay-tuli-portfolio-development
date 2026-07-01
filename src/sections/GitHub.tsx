import { ArrowRight, GitCommit, Flame, Star, GitFork } from "lucide-react";
import { useMemo, useState } from "react";
import { motion } from "framer-motion";
import { FadeIn } from "../components/FadeIn";

// Seeded PRNG for stable random data
function seededRandom(seed: number) {
  let s = seed;
  return () => {
    s = (s * 9301 + 49297) % 233280;
    return s / 233280;
  };
}

const LEVELS = ["#18181B", "#1F2937", "#374151", "#4ADE80"];

function generateContributions() {
  const rand = seededRandom(42);
  const grid: number[][] = [];
  for (let row = 0; row < 7; row++) {
    const r: number[] = [];
    for (let col = 0; col < 52; col++) {
      const seasonal = Math.sin((col / 52) * Math.PI * 2) * 0.5 + 0.5;
      const weekend = row === 0 || row === 6 ? 0.4 : 1;
      const noise = rand();
      const value = seasonal * weekend * (0.4 + noise * 0.6);
      let level = 0;
      if (value > 0.85) level = 3;
      else if (value > 0.55) level = 2;
      else if (value > 0.25) level = 1;
      r.push(level);
    }
    grid.push(r);
  }
  return grid;
}

function StatCard({
  icon: Icon,
  value,
  label,
  delay = 0,
}: {
  icon: React.ComponentType<{ className?: string; strokeWidth?: number }>;
  value: string;
  label: string;
  delay?: number;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.6, delay, ease: [0.16, 1, 0.3, 1] }}
      className="group flex items-center gap-3 px-4 py-3 rounded-xl bg-zinc-900/50 border border-zinc-800/70 hover:border-zinc-700 transition-colors"
    >
      <div className="w-9 h-9 rounded-lg bg-zinc-800 flex items-center justify-center text-zinc-400 group-hover:text-indigo-400 group-hover:bg-indigo-500/10 transition-colors">
        <Icon className="w-4 h-4" strokeWidth={1.5} />
      </div>
      <div>
        <div className="font-mono text-base text-zinc-100 leading-tight">
          {value}
        </div>
        <div className="font-mono text-[10px] uppercase tracking-wider text-zinc-500 mt-0.5">
          {label}
        </div>
      </div>
    </motion.div>
  );
}

export function GitHub() {
  const grid = useMemo(() => generateContributions(), []);
  const [hovered, setHovered] = useState<{
    level: number;
    col: number;
    row: number;
  } | null>(null);

  const monthLabels = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

  return (
    <section className="px-4 sm:px-6 lg:px-8 py-16 sm:py-20 lg:py-24">
      <div className="max-w-3xl mx-auto">
        <FadeIn>
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl sm:text-2xl font-semibold text-zinc-100">
              GitHub
            </h2>
            <a
              href="https://github.com"
              target="_blank"
              rel="noreferrer noopener"
              className="group inline-flex items-center gap-1 text-sm text-indigo-400 hover:text-indigo-300 transition-colors"
            >
              View on GitHub
              <ArrowRight
                className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5"
                strokeWidth={1.5}
              />
            </a>
          </div>
        </FadeIn>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 sm:gap-3 mb-6">
          <StatCard icon={GitCommit} value="1,247" label="Contributions" delay={0.1} />
          <StatCard icon={Flame} value="89" label="Longest streak" delay={0.15} />
          <StatCard icon={Star} value="50+" label="Stars earned" delay={0.2} />
          <StatCard icon={GitFork} value="12" label="Forks" delay={0.25} />
        </div>

        <FadeIn delay={0.25}>
          <div className="relative overflow-x-auto no-scrollbar -mx-2 px-2 pb-2 bg-zinc-900/30 border border-zinc-800/70 rounded-2xl p-4">
            {/* Month labels */}
            <div className="hidden sm:grid grid-cols-12 gap-1 mb-1 ml-7 text-[10px] font-mono text-zinc-600">
              {monthLabels.map((m, i) => (
                <span key={i}>{m}</span>
              ))}
            </div>

            <div className="flex gap-3">
              {/* Day labels */}
              <div className="hidden sm:flex flex-col justify-between text-[10px] font-mono text-zinc-600 py-0.5 h-[88px]">
                <span>Mon</span>
                <span>Wed</span>
                <span>Fri</span>
              </div>

              <div className="grid grid-rows-7 gap-1 min-w-fit relative">
                {grid.map((row, ri) => (
                  <div key={ri} className="grid grid-cols-52 gap-1">
                    {row.map((level, ci) => (
                      <motion.div
                        key={ci}
                        initial={{ opacity: 0, scale: 0 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true, margin: "-50px" }}
                        transition={{
                          duration: 0.3,
                          delay: (ri * 52 + ci) * 0.0008,
                          ease: "easeOut",
                        }}
                        onMouseEnter={() =>
                          setHovered({ level, col: ci, row: ri })
                        }
                        onMouseLeave={() => setHovered(null)}
                        className="w-2.5 h-2.5 sm:w-3 sm:h-3 rounded-sm transition-all duration-150 cursor-pointer hover:ring-1 hover:ring-indigo-400/60"
                        style={{ backgroundColor: LEVELS[level] }}
                      />
                    ))}
                  </div>
                ))}

                {/* Tooltip */}
                {hovered && (
                  <div
                    className="absolute -top-9 px-2 py-1 rounded-md bg-zinc-800 text-zinc-100 text-[10px] font-mono whitespace-nowrap pointer-events-none z-10 ring-1 ring-zinc-700"
                    style={{
                      left: `${hovered.col * 14}px`,
                    }}
                  >
                    {hovered.level} contribution{hovered.level !== 1 ? "s" : ""}
                  </div>
                )}
              </div>
            </div>
          </div>
        </FadeIn>

        <FadeIn delay={0.35}>
          <div className="flex items-center justify-end gap-2 mt-4 text-xs font-mono text-zinc-500">
            <span>Less</span>
            {LEVELS.map((c, i) => (
              <span
                key={i}
                className="w-2.5 h-2.5 sm:w-3 sm:h-3 rounded-sm"
                style={{ backgroundColor: c }}
              />
            ))}
            <span>More</span>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
