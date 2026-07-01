import { YearPill, ProjectRow } from "../components/ProjectRow";
import { SectionLabel } from "../components/SectionLabel";
import { FadeIn } from "../components/FadeIn";

const ITEMS = [
  { year: "2026", title: "DUO Studios recreation" },
  { year: "2025", title: "Fishing Adventure" },
  { year: "2025", title: "OCult scroll-driven study" },
  { year: "2025", title: "Botanicals with Shery.js" },
  { year: "2025", title: "Animated drinks landing" },
  { year: "2024", title: "ExoApe recreation" },
  { year: "2024", title: "Refokus recreation" },
  { year: "2024", title: "Cuberto cursor recreation" },
  { year: "2024", title: "Doze Studios recreation" },
  { year: "2024", title: "GSAP timelines study" },
  { year: "2024", title: "Two Good recreation" },
  { year: "2024", title: "Draggable GSAP slider" },
  { year: "2024", title: "Design recreations collection" },
  { year: "2024", title: "Three.js nature slider" },
  { year: "2023", title: "Interactive museum horizontal scroll" },
];

export function CreativeCoding() {
  return (
    <section className="px-4 sm:px-6 lg:px-8 py-16 sm:py-20 lg:py-24">
      <div className="max-w-3xl mx-auto">
        <FadeIn>
          <div className="mb-2">
            <SectionLabel>Creative Coding</SectionLabel>
          </div>
        </FadeIn>

        <div>
          {ITEMS.map((it, i) => (
            <ProjectRow
              key={i}
              index={i}
              left={<YearPill year={it.year} />}
              title={it.title}
              description={null}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
