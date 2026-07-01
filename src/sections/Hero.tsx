import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { useEffect, useRef } from "react";
import { gsap } from "gsap";

const STACK = [
  { name: "React", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg" },
  { name: "Next.js", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nextjs/nextjs-original.svg" },
  { name: "TypeScript", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/typescript/typescript-original.svg" },
  { name: "JavaScript", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg" },
  { name: "Tailwind CSS", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/tailwindcss/tailwindcss-original.svg" },
  { name: "GSAP", icon: "https://www.creativeatishay.in/images/gsap.webp" },
  { name: "Figma", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/figma/figma-original.svg" },
];

function CloudSVG({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 200 100"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d="M20 70 C20 50, 40 45, 55 50 C58 35, 85 30, 95 45 C110 40, 130 50, 125 65 C140 60, 160 70, 155 80 L25 80 C15 80, 12 75, 20 70 Z"
        fill="currentColor"
        fillOpacity="0.08"
      />
    </svg>
  );
}

function StarSVG({ className, style }: { className?: string; style?: React.CSSProperties }) {
  return (
    <svg
      className={className}
      style={style}
      viewBox="0 0 24 24"
      fill="currentColor"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path d="M12 2L13.5 8.5L20 9.5L15 14L16.5 20.5L12 17L7.5 20.5L9 14L4 9.5L10.5 8.5L12 2Z" />
    </svg>
  );
}

function MagneticAvatar() {
  const ref = useRef<HTMLDivElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const springX = useSpring(x, { stiffness: 150, damping: 15, mass: 0.1 });
  const springY = useSpring(y, { stiffness: 150, damping: 15, mass: 0.1 });
  const rotateX = useTransform(springY, [-20, 20], [10, -10]);
  const rotateY = useTransform(springX, [-20, 20], [-10, 10]);

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const offsetX = e.clientX - rect.left - rect.width / 2;
    const offsetY = e.clientY - rect.top - rect.height / 2;
    x.set(offsetX * 0.3);
    y.set(offsetY * 0.3);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{ rotateX, rotateY, transformPerspective: 1000 }}
      className="relative w-20 h-20 sm:w-24 sm:h-24 shrink-0"
    >
      <div className="absolute -inset-1 rounded-2xl bg-gradient-to-br from-indigo-500/40 via-fuchsia-500/30 to-rose-500/30 blur-md opacity-70" />
      <img
        src="https://api.dicebear.com/7.x/notionists/svg?seed=AtishayTuli&backgroundColor=18181b"
        alt="Atishay Tuli"
        className="relative w-full h-full rounded-2xl object-cover bg-zinc-800 ring-1 ring-zinc-700/50"
      />
      <div className="absolute -bottom-1 -right-1 w-5 h-5 rounded-full bg-[#09090B] flex items-center justify-center">
        <span className="w-3 h-3 rounded-full bg-emerald-400 animate-pulse" />
      </div>
    </motion.div>
  );
}

export function Hero() {
  const headline = "I design it, build it, and make it move.";
  const words = headline.split(" ");

  useEffect(() => {
    gsap.to(".hero-cloud", {
      y: -8,
      duration: 4,
      ease: "sine.inOut",
      yoyo: true,
      repeat: -1,
      stagger: 0.5,
    });
    gsap.to(".hero-star", {
      rotate: 360,
      duration: 30,
      ease: "none",
      repeat: -1,
      transformOrigin: "center",
    });
  }, []);

  return (
    <section className="relative min-h-screen flex flex-col justify-center px-4 sm:px-6 lg:px-8 pt-24 sm:pt-28 pb-16 overflow-hidden">
      {/* Decorative clouds top-right */}
      <div className="absolute top-12 right-0 sm:top-16 sm:right-12 text-zinc-100 pointer-events-none">
        <CloudSVG className="hero-cloud w-40 sm:w-56" />
        <CloudSVG className="hero-cloud w-28 sm:w-40 -mt-12 ml-12" />
      </div>

      {/* Decorative star top-left */}
      <div className="absolute top-32 left-4 sm:left-12 text-indigo-500/30 pointer-events-none">
        <StarSVG className="hero-star w-6 h-6" />
      </div>
      <div className="absolute top-1/2 right-8 sm:right-24 text-amber-400/20 pointer-events-none hidden sm:block">
        <StarSVG className="hero-star w-4 h-4" />
      </div>

      {/* Subtle radial gradient backdrop */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_30%,rgba(99,102,241,0.08),transparent_50%)] pointer-events-none" />

      <div className="max-w-3xl mx-auto w-full relative">
        {/* Top Badge */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="flex justify-center sm:justify-start mb-8"
        >
          <span className="inline-flex items-center gap-2 bg-zinc-900 border border-zinc-800 text-zinc-300 text-xs px-4 py-1.5 rounded-full">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
            Creative
          </span>
        </motion.div>

        {/* Profile Block */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-wrap items-center gap-4 mb-8 sm:mb-10"
        >
          <MagneticAvatar />
          <div className="flex flex-col gap-1.5">
            <div className="flex items-center gap-1.5">
              <h1 className="text-lg sm:text-xl font-semibold text-zinc-100">
                Atishay Tuli
              </h1>
              <svg
                viewBox="0 0 24 24"
                className="w-4 h-4 text-indigo-500"
                fill="currentColor"
              >
                <path d="M12 2L14.5 8.5L21 9.5L16 14L17.5 21L12 17.5L6.5 21L8 14L3 9.5L9.5 8.5L12 2Z" />
              </svg>
            </div>
            <p className="text-sm text-zinc-400">Creative Frontend Developer</p>
            <span className="text-xs font-mono text-zinc-500 bg-zinc-900 px-2 py-1 rounded-md w-fit border border-zinc-800/50">
              2026 · open to work
            </span>
          </div>
        </motion.div>

        {/* Headline */}
        <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-semibold text-zinc-100 leading-[1.1] tracking-tight mb-8 overflow-hidden">
          {words.map((word, i) => (
            <span
              key={i}
              className="inline-block overflow-hidden align-bottom mr-[0.25em]"
            >
              <motion.span
                className="inline-block"
                initial={{ y: "100%" }}
                animate={{ y: 0 }}
                transition={{
                  duration: 0.8,
                  delay: 0.2 + i * 0.08,
                  ease: [0.16, 1, 0.3, 1],
                }}
              >
                {word}
              </motion.span>
            </span>
          ))}
        </h2>

        {/* Bio */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="text-sm sm:text-base text-zinc-400 max-w-xl leading-relaxed mb-10"
        >
          Self-taught developer &amp; designer. I've shipped products used by
          40,000+ people, written open source, and built sites for clients
          across the globe. All designed and coded by me.
        </motion.p>

        {/* Stack */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 1, ease: [0.16, 1, 0.3, 1] }}
          className="flex items-center gap-4 sm:gap-5 flex-wrap"
        >
          <span className="font-mono text-xs text-zinc-500">Stack</span>
          <div className="flex items-center gap-3 sm:gap-4 flex-wrap">
            {STACK.map((tech, i) => (
              <motion.div
                key={tech.name}
                initial={{ opacity: 0, scale: 0.5 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{
                  duration: 0.4,
                  delay: 1.1 + i * 0.06,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="group relative w-6 h-6 sm:w-7 sm:h-7 opacity-80 hover:opacity-100 hover:scale-110 transition-all duration-300"
              >
                <img
                  src={tech.icon}
                  alt={tech.name}
                  className="w-full h-full object-contain"
                />
                <span className="pointer-events-none absolute -bottom-7 left-1/2 -translate-x-1/2 whitespace-nowrap text-[10px] font-mono bg-zinc-800 text-zinc-200 px-2 py-0.5 rounded opacity-0 group-hover:opacity-100 transition-opacity">
                  {tech.name}
                </span>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Scroll indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 1.6 }}
          className="mt-16 sm:mt-20 flex items-center gap-2 text-zinc-500"
        >
          <span className="font-mono text-[10px] uppercase tracking-[0.2em]">Scroll</span>
          <div className="relative w-px h-10 bg-zinc-800 overflow-hidden">
            <motion.div
              className="absolute top-0 left-0 w-px h-3 bg-indigo-400"
              animate={{ y: [0, 40, 0] }}
              transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
            />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
