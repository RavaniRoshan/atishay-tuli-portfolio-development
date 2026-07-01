import { ArrowRight } from "lucide-react";
import { InlineBadge } from "../components/InlineBadge";
import { MetricPill, YearPill, ProjectRow } from "../components/ProjectRow";
import { SectionLabel } from "../components/SectionLabel";
import { FadeIn } from "../components/FadeIn";

export function Products() {
  return (
    <section className="px-4 sm:px-6 lg:px-8 py-16 sm:py-20 lg:py-24">
      <div className="max-w-3xl mx-auto">
        <FadeIn>
          <div className="mb-6 flex items-center gap-2">
            <SectionLabel>Products</SectionLabel>
            <span className="text-[10px] font-mono text-zinc-700">·</span>
            <span className="text-[10px] font-mono text-zinc-600">7</span>
          </div>
        </FadeIn>

        <div>
          <ProjectRow
            index={0}
            left={<MetricPill value="40,000+" label="visitors" />}
            title="Will You Be My Valentine"
            description={
              <>
                A small interactive experience that went viral with 37.5k
                visitors, no ads, no budget. Featured in{" "}
                <InlineBadge href="https://muz.li">Muzli</InlineBadge> Top #10
                and recognized by{" "}
                <InlineBadge href="https://save.design">Save.design</InlineBadge>
                .
              </>
            }
          />
          <ProjectRow
            index={1}
            left={<MetricPill value="100+" label="downloads" />}
            title="Woblo"
            description="Turn any website into your design system. Pick colors, fonts, spacing, components. A Chrome extension for designers and devs."
          />
          <ProjectRow
            index={2}
            left={<MetricPill value="8.77k+" label="viewers" />}
            title="AI Best Prompts"
            description={
              <>
                The only AI prompt library with a trust score. Curated, ranked,
                and ready to copy. Launched on{" "}
                <InlineBadge href="https://producthunt.com">
                  Product Hunt
                </InlineBadge>{" "}
                and{" "}
                <InlineBadge href="https://peerlist.io">Peerlist</InlineBadge>.
              </>
            }
          />
          <ProjectRow
            index={3}
            left={<MetricPill value="2,500+" label="visitors" />}
            title="Oops Hubby"
            description={
              <>
                A playful AI tool that generates creative excuses for husbands
                in awkward situations. Launched on{" "}
                <InlineBadge href="https://producthunt.com">
                  Product Hunt
                </InlineBadge>
                .
              </>
            }
          />
          <ProjectRow
            index={4}
            left={<YearPill year="2025" />}
            title="Mosaic Maker"
            description="Turn any image into a mosaic of circles or squares. Adjust cell size, density, and export in high resolution."
          />
          <ProjectRow
            index={5}
            left={<YearPill year="2025" />}
            title="Sticky Notes"
            description="A minimal sticky notes app. Quick capture, color tags, drag to reorder. Lives in your browser, syncs locally."
          />
          <ProjectRow
            index={6}
            left={<YearPill year="2024" />}
            title="Signature Maker"
            description="Draw, customize, and save your signature. Export as PNG or SVG. Built for freelancers, devs, and paperwork haters."
          />
        </div>

        <FadeIn delay={0.2}>
          <a
            href="#"
            className="group inline-flex items-center gap-1 mt-6 text-xs text-zinc-500 hover:text-indigo-400 font-mono transition-colors"
          >
            View all (4 more)
            <ArrowRight className="w-3 h-3 transition-transform group-hover:translate-x-0.5" strokeWidth={1.5} />
          </a>
        </FadeIn>
      </div>
    </section>
  );
}
