import { InlineBadge } from "../components/InlineBadge";
import { YearPill, ProjectRow } from "../components/ProjectRow";
import { SectionLabel } from "../components/SectionLabel";
import { FadeIn } from "../components/FadeIn";

export function FigmaDesign() {
  return (
    <section className="px-4 sm:px-6 lg:px-8 py-16 sm:py-20 lg:py-24">
      <div className="max-w-3xl mx-auto">
        <FadeIn>
          <div className="mb-2">
            <SectionLabel>Figma Design</SectionLabel>
          </div>
        </FadeIn>

        <div>
          <ProjectRow
            index={0}
            left={<YearPill year="2025" />}
            title="Roadside Coder Redesign"
            description={
              <span className="text-zinc-500 text-xs font-mono">
                Case study · soon
              </span>
            }
          />
          <ProjectRow
            index={1}
            left={<YearPill year="2024" />}
            title="HKL App"
            description={
              <>
                Full mobile app design for the HKL community platform.{" "}
                <InlineBadge href="#">Case study</InlineBadge>
              </>
            }
          />
          <ProjectRow
            index={2}
            left={<YearPill year="2024" />}
            title="DSOL"
            description={
              <span className="text-zinc-500 text-xs font-mono">
                Case study · soon
              </span>
            }
          />
        </div>
      </div>
    </section>
  );
}
