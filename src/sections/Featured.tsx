import { motion } from "framer-motion";
import { ExternalLink } from "lucide-react";
import { SectionLabel } from "../components/SectionLabel";
import { FadeIn } from "../components/FadeIn";

const FEATURED = [
  { name: "Muzli", url: "https://muz.li", note: "Top 10 Design" },
  { name: "Save.design", url: "https://save.design", note: "Featured" },
  { name: "One Page Love", url: "https://onepagelove.com", note: "Site of the Day" },
  { name: "Product Hunt", url: "https://producthunt.com", note: "#2 of the Day" },
  { name: "Peerlist", url: "https://peerlist.io", note: "Launched" },
  { name: "Godly", url: "https://godly.website", note: "Featured" },
];

export function Featured() {
  return (
    <section className="px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
      <div className="max-w-3xl mx-auto">
        <FadeIn>
          <div className="mb-5">
            <SectionLabel>Featured in</SectionLabel>
          </div>
        </FadeIn>

        <FadeIn delay={0.1}>
          <div className="flex flex-wrap gap-2">
            {FEATURED.map((f, i) => (
              <motion.a
                key={f.name}
                href={f.url}
                target="_blank"
                rel="noreferrer noopener"
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{
                  duration: 0.5,
                  delay: i * 0.05,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="group inline-flex items-center gap-2 px-3.5 py-2 rounded-full bg-zinc-900/50 border border-zinc-800 hover:border-zinc-700 hover:bg-zinc-900 transition-all"
              >
                <span className="text-sm text-zinc-200 group-hover:text-zinc-50">
                  {f.name}
                </span>
                <span className="text-[10px] font-mono uppercase tracking-wider text-zinc-500 group-hover:text-indigo-400 transition-colors">
                  {f.note}
                </span>
                <ExternalLink
                  className="w-3 h-3 text-zinc-600 group-hover:text-indigo-400 transition-colors"
                  strokeWidth={1.5}
                />
              </motion.a>
            ))}
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
