import { InlineBadge } from "../components/InlineBadge";
import { SectionLabel } from "../components/SectionLabel";
import { FadeIn } from "../components/FadeIn";
import { motion } from "framer-motion";

type Client = {
  tags: string[];
  title: string;
  description?: string;
  incomplete?: boolean;
  caseStudy?: boolean;
};

const CLIENTS: Client[] = [
  { tags: ["Dev + Design", "web"], title: "FBA prep & fulfillment (3PL)" },
  { tags: ["Dev + Design", "web"], title: "Architecture studio site" },
  { tags: ["Dev + Design", "web"], title: "Web-dev services site" },
  { tags: ["Dev + Design", "web"], title: "Mountain Bird Bagpackers" },
  { tags: ["Dev + Design", "web"], title: "Education funding NGO" },
  { tags: ["Dev + Design", "web"], title: "Angler community" },
  {
    tags: ["Dev + Design", "app"],
    title: "Recyclables pickup",
    incomplete: true,
  },
  { tags: ["Dev + Design", "web"], title: "IT services corporate site" },
  {
    tags: ["Dev + Design", "web"],
    title: "Agency landing page with animations",
  },
  { tags: ["Dev + Design", "app"], title: "HKL Community", caseStudy: true },
  { tags: ["Dev + Design", "web"], title: "UAE property marketplace" },
  { tags: ["Dev + Design", "app"], title: "Delivery dashboard" },
  { tags: ["Dev + Design", "app"], title: "Internal admin portal" },
  { tags: ["Dev + Design", "app"], title: "HR & jobs app" },
  { tags: ["Dev + Design", "web"], title: "Phoenix home repair" },
  { tags: ["Dev + Design", "web"], title: "Grief support community" },
];

function ClientRow({ client, index }: { client: Client; index: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{
        duration: 0.55,
        delay: (index % 6) * 0.05,
        ease: [0.16, 1, 0.3, 1],
      }}
      className="group grid grid-cols-1 sm:grid-cols-[7rem_1fr] md:grid-cols-[9rem_1fr] gap-3 sm:gap-6 py-5 border-b border-zinc-800/70"
    >
      <div className="flex sm:flex-col gap-1.5 sm:gap-1 flex-wrap">
        {client.tags.map((t) => (
          <span
            key={t}
            className="bg-zinc-900 text-zinc-400 text-[10px] font-mono px-2 py-0.5 rounded w-fit"
          >
            {t}
          </span>
        ))}
      </div>
      <div className="min-w-0 flex items-baseline gap-2 flex-wrap">
        <h3 className="text-sm sm:text-base font-medium text-zinc-100 transition-transform duration-300 ease-out group-hover:translate-x-1">
          {client.title}
        </h3>
        {client.incomplete && (
          <span className="text-[10px] text-zinc-500 border border-zinc-700 px-2 py-0.5 rounded">
            Incomplete
          </span>
        )}
        {client.caseStudy && (
          <InlineBadge href="#">Case study</InlineBadge>
        )}
      </div>
    </motion.div>
  );
}

export function ClientWorks() {
  return (
    <section className="px-4 sm:px-6 lg:px-8 py-16 sm:py-20 lg:py-24">
      <div className="max-w-3xl mx-auto">
        <FadeIn>
          <div className="mb-2">
            <SectionLabel>Client Works</SectionLabel>
          </div>
        </FadeIn>

        <div>
          {CLIENTS.map((c, i) => (
            <ClientRow key={i} client={c} index={i} />
          ))}
        </div>

        <FadeIn delay={0.2}>
          <p className="text-xs text-zinc-500 font-mono mt-6">
            16 client works · India, UAE, US
          </p>
        </FadeIn>
      </div>
    </section>
  );
}
