import { ArrowRight } from "lucide-react";
import { InlineBadge } from "../components/InlineBadge";
import { MetricPill, YearPill, ProjectRow } from "../components/ProjectRow";
import { SectionLabel } from "../components/SectionLabel";
import { FadeIn } from "../components/FadeIn";

export function OpenSource() {
  return (
    <section className="px-4 sm:px-6 lg:px-8 py-16 sm:py-20 lg:py-24">
      <div className="max-w-3xl mx-auto">
        <FadeIn>
          <div className="mb-2">
            <SectionLabel>Open Source</SectionLabel>
          </div>
        </FadeIn>

        <div>
          <ProjectRow
            index={0}
            left={<MetricPill value="50+" label="stars" />}
            title="design.md"
            description={
              <>
                Paste any URL and get a <code className="text-zinc-200 font-mono text-xs">DESIGN.md</code>{" "}
                — the site's real colors, typography, spacing, and tokens,
                extracted and ready to use.{" "}
                <InlineBadge href="https://github.com">GitHub</InlineBadge>
              </>
            }
          />
          <ProjectRow
            index={1}
            left={<YearPill year="2024" />}
            title="Volunteer Platform"
            description="Contributed the frontend design and implementation for an open-source volunteer matching platform used by NGOs."
          />
        </div>

        <FadeIn delay={0.2}>
          <a
            href="#"
            className="group inline-flex items-center gap-1 mt-6 text-xs text-zinc-500 hover:text-indigo-400 font-mono transition-colors"
          >
            View all (1 more)
            <ArrowRight className="w-3 h-3 transition-transform group-hover:translate-x-0.5" strokeWidth={1.5} />
          </a>
        </FadeIn>
      </div>
    </section>
  );
}
