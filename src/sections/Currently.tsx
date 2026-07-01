import { motion } from "framer-motion";
import { Circle } from "lucide-react";
import { SectionLabel } from "../components/SectionLabel";
import { FadeIn } from "../components/FadeIn";

const ITEMS = [
  { status: "active", text: "Building a new motion-heavy portfolio template" },
  { status: "active", text: "Learning Three.js + React Three Fiber" },
  { status: "listening", text: "Pritam × Arijit Singh × Any Lo-fi" },
  { status: "reading", text: "Refactoring UI" },
];

const STATUS_COLORS: Record<string, string> = {
  active: "text-emerald-400",
  listening: "text-indigo-400",
  reading: "text-amber-400",
};

export function Currently() {
  return (
    <section className="px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
      <div className="max-w-3xl mx-auto">
        <FadeIn>
          <div className="mb-5">
            <SectionLabel>Currently</SectionLabel>
          </div>
        </FadeIn>

        <FadeIn delay={0.1}>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
            {ITEMS.map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{
                  duration: 0.5,
                  delay: 0.1 + i * 0.06,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="group flex items-center gap-3 px-4 py-3 rounded-xl bg-zinc-900/40 border border-zinc-800/50 hover:border-zinc-700 transition-colors"
              >
                <span className="relative flex items-center justify-center">
                  <Circle
                    className={`w-2.5 h-2.5 ${STATUS_COLORS[item.status]} fill-current animate-pulse`}
                    strokeWidth={0}
                  />
                  <span
                    className={`absolute inset-0 w-2.5 h-2.5 rounded-full ${STATUS_COLORS[item.status]} opacity-30 blur-sm animate-pulse`}
                  />
                </span>
                <span className="text-sm text-zinc-300 leading-snug">
                  {item.text}
                </span>
              </motion.div>
            ))}
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
