import { InlineBadge } from "../components/InlineBadge";
import { MetricPill, YearPill, ProjectRow } from "../components/ProjectRow";
import { SectionLabel } from "../components/SectionLabel";
import { FadeIn } from "../components/FadeIn";

export function Projects() {
  return (
    <section className="px-4 sm:px-6 lg:px-8 py-16 sm:py-20 lg:py-24">
      <div className="max-w-3xl mx-auto">
        <FadeIn>
          <div className="mb-2">
            <SectionLabel>Projects</SectionLabel>
          </div>
        </FadeIn>

        <div>
          <ProjectRow
            index={0}
            left={<MetricPill value="6,500+" label="users" />}
            title="MakeMyAISite"
            description={
              <>
                An AI site builder that turns a single prompt into a deployed,
                SEO-friendly landing page.{" "}
                <InlineBadge href="#">Case study</InlineBadge>
              </>
            }
          />
          <ProjectRow
            index={1}
            left={<YearPill year="2026" />}
            title="Served AI Chef"
            description="AI recipe platform that generates personalized recipes from ingredients you already have at home."
          />
          <ProjectRow
            index={2}
            left={<YearPill year="2026" />}
            title="Meeeery"
            description="A pixel-perfect Yeezy.com clone with a custom cart, smooth page transitions, and bold typography."
          />
          <ProjectRow
            index={3}
            left={<YearPill year="2025" />}
            title="Blink AI"
            description="PDF summary tool that uses AI to condense long documents into scannable bullet points."
          />
          <ProjectRow
            index={4}
            left={<YearPill year="2025" />}
            title="Code Reviewer"
            description="AI-powered code review that flags bugs, smells, and improvements right inside your PR."
          />
          <ProjectRow
            index={5}
            left={<YearPill year="2024" />}
            title="Custom iPhone Cases"
            description="E-commerce configurator that lets customers design and preview their own phone case in real-time."
          />
          <ProjectRow
            index={6}
            left={<YearPill year="2024" />}
            title="Video Chat App"
            description="Real-time video chat built with React, WebRTC, and ZegoCloud. Group rooms, screen share, low latency."
          />
          <ProjectRow
            index={7}
            left={<YearPill year="2024" />}
            title="Product Scraper"
            description="Python + Flask scraper that pulls product data from e-commerce sites into structured JSON."
          />
        </div>
      </div>
    </section>
  );
}
