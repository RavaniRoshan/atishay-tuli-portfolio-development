import { InlineBadge } from "../components/InlineBadge";
import { YearPill, ProjectRow } from "../components/ProjectRow";
import { SectionLabel } from "../components/SectionLabel";
import { FadeIn } from "../components/FadeIn";

export function JustForFun() {
  return (
    <section className="px-4 sm:px-6 lg:px-8 py-16 sm:py-20 lg:py-24">
      <div className="max-w-3xl mx-auto">
        <FadeIn>
          <div className="mb-2">
            <SectionLabel>Just For Fun</SectionLabel>
          </div>
        </FadeIn>

        <div>
          <ProjectRow
            index={0}
            left={<YearPill year="2025" />}
            title="Peeeps Pop"
            description={
              <>
                Open Peeps characters dancing around the browser window, reacting
                to your cursor. Built in pure JS.{" "}
                <InlineBadge href="https://onepagelove.com">
                  One Page Love
                </InlineBadge>{" "}
                <InlineBadge href="https://muz.li">Muzli</InlineBadge>
              </>
            }
          />
          <ProjectRow
            index={1}
            left={<YearPill year="2025" />}
            title="stfu"
            description="A kinetic type experiment that uses the Web Audio API to react to ambient noise. Try it loud."
          />
        </div>
      </div>
    </section>
  );
}
