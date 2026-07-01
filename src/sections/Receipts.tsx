import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const MESSAGES: { side: "left" | "right"; text: string }[] = [
  { side: "left", text: "so… is the work actually good? 👀" },
  { side: "right", text: "yeah. let me show you." },
  {
    side: "left",
    text:
      "Valentine project, deployed Feb 10th. 40,000+ visitors. zero ads. zero budget. still ranking #1 for the valentine keyword.",
  },
  {
    side: "right",
    text:
      "Muzli Top 10. Save.design. One Page Love. featured by the design community, not paid for.",
  },
  {
    side: "left",
    text: "MakeMyAISite, 30,000+ visitors, 6,500+ users. ranked #2 on Google.",
  },
  {
    side: "right",
    text:
      "AI Best Prompts, #2 on Product Hunt. design.md, 50+ GitHub stars.",
  },
  { side: "left", text: "20+ client sites shipped across India, UAE, and the US." },
  { side: "right", text: "…okay that's actually not normal" },
  { side: "left", text: "built different 🤷" },
];

export function Receipts() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!containerRef.current) return;

    const ctx = gsap.context(() => {
      const lines = containerRef.current!.querySelectorAll(".receipt-line");
      lines.forEach((line) => {
        gsap.fromTo(
          line,
          { opacity: 0, y: 24, scale: 0.98 },
          {
            opacity: 1,
            y: 0,
            scale: 1,
            duration: 0.8,
            ease: "power3.out",
            scrollTrigger: {
              trigger: line,
              start: "top 88%",
              toggleActions: "play none none none",
            },
          }
        );
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section className="px-4 sm:px-6 lg:px-8 py-16 sm:py-20 lg:py-24">
      <div className="max-w-3xl mx-auto">
        {/* Header */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 sm:gap-4 pb-6 border-b border-zinc-800">
          <h2 className="text-2xl sm:text-3xl font-semibold text-zinc-100">
            Receipts
          </h2>
          <p className="text-sm sm:text-base text-zinc-500 sm:text-right">
            Proof, not promises.
          </p>
        </div>

        {/* Chat messages */}
        <div ref={containerRef} className="py-8 sm:py-10 space-y-5 sm:space-y-6">
          {MESSAGES.map((m, i) => (
            <div
              key={i}
              className={`receipt-line flex ${
                m.side === "left" ? "justify-start" : "justify-end"
              }`}
            >
              <div
                className={`px-4 py-2.5 max-w-lg text-sm sm:text-base leading-relaxed rounded-2xl ${
                  m.side === "left"
                    ? "bg-zinc-900/60 text-zinc-200 rounded-tl-sm"
                    : "bg-blue-600/15 text-zinc-200 rounded-tr-sm border border-blue-500/20"
                }`}
              >
                {m.text}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
