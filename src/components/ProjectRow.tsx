import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import type { ReactNode } from "react";
import { MetricPill, YearPill } from "./MetricPill";

type Props = {
  left: ReactNode;
  title: string;
  href?: string;
  description: ReactNode;
  badges?: ReactNode;
  index?: number;
};

export function ProjectRow({ left, title, href, description, badges, index = 0 }: Props) {
  const content = (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{
        duration: 0.6,
        delay: index * 0.05,
        ease: [0.16, 1, 0.3, 1],
      }}
      className="group relative grid grid-cols-1 sm:grid-cols-[7rem_1fr] md:grid-cols-[9rem_1fr] gap-3 sm:gap-6 py-6 border-b border-zinc-800/70"
    >
      {/* Hover accent line */}
      <span className="absolute left-0 top-0 bottom-0 w-px bg-gradient-to-b from-indigo-500/0 via-indigo-500/0 to-indigo-500/0 group-hover:from-indigo-500/60 group-hover:via-indigo-500/40 group-hover:to-indigo-500/0 transition-all duration-500" />

      <div className="flex sm:block items-center sm:items-start">
        {typeof left === "string" && /^\d{4}$/.test(left) ? (
          <YearPill year={left} />
        ) : (
          left
        )}
      </div>
      <div className="min-w-0">
        <div className="flex items-baseline gap-2 flex-wrap">
          <h3 className="text-base sm:text-lg font-medium text-zinc-100 transition-transform duration-300 ease-out group-hover:translate-x-1 inline-flex items-center gap-2">
            {title}
            {href && (
              <ArrowRight
                className="w-4 h-4 text-zinc-500 -translate-x-1 opacity-0 transition-all duration-300 group-hover:translate-x-0 group-hover:opacity-100 group-hover:text-indigo-400"
                strokeWidth={1.5}
              />
            )}
          </h3>
          {badges}
        </div>
        {description != null && (
          <p className="text-sm text-zinc-400 leading-relaxed mt-1.5">
            {description}
          </p>
        )}
      </div>
    </motion.div>
  );

  if (href) {
    return (
      <a
        href={href}
        target="_blank"
        rel="noreferrer noopener"
        className="block"
      >
        {content}
      </a>
    );
  }
  return content;
}

export { MetricPill, YearPill };
