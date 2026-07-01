import { ArrowRight } from "lucide-react";
import { SectionLabel } from "../components/SectionLabel";
import { FadeIn } from "../components/FadeIn";

const LINKS = [
  { label: "GitHub", href: "https://github.com" },
  { label: "LinkedIn", href: "https://linkedin.com" },
  { label: "Dribbble", href: "https://dribbble.com" },
  { label: "Muzli", href: "https://muz.li" },
  { label: "Universe", href: "https://universe.com" },
  { label: "X", href: "https://x.com" },
];

export function Contact() {
  return (
    <section className="px-4 sm:px-6 lg:px-8 py-16 sm:py-20 lg:py-24">
      <div className="max-w-3xl mx-auto">
        <FadeIn>
          <div className="mb-6">
            <SectionLabel>Contact</SectionLabel>
          </div>
        </FadeIn>

        <FadeIn delay={0.1}>
          <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
            {LINKS.map((l) => (
              <a
                key={l.label}
                href={l.href}
                target="_blank"
                rel="noreferrer noopener"
                className="group inline-flex items-center gap-1 text-sm text-zinc-400 hover:text-indigo-400 transition-colors"
              >
                {l.label}
                <ArrowRight
                  className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5"
                  strokeWidth={1.5}
                />
              </a>
            ))}
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
