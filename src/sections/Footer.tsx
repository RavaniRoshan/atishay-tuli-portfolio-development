import { useEffect, useState } from "react";
import { Heart } from "lucide-react";

function PlantSVG({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 80 100"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d="M22 70 L58 70 L54 95 L26 95 Z"
        fill="#3f3f46"
        stroke="#52525b"
        strokeWidth="1"
      />
      <rect x="20" y="66" width="40" height="6" rx="1" fill="#52525b" />
      <path
        d="M40 70 C 40 50, 35 35, 28 18"
        stroke="#4ade80"
        strokeWidth="1.5"
        fill="none"
        strokeLinecap="round"
      />
      <path
        d="M40 70 C 40 50, 45 32, 52 20"
        stroke="#4ade80"
        strokeWidth="1.5"
        fill="none"
        strokeLinecap="round"
      />
      <path
        d="M40 70 L 40 22"
        stroke="#4ade80"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
      <ellipse
        cx="28"
        cy="18"
        rx="7"
        ry="4"
        fill="#22c55e"
        transform="rotate(-30 28 18)"
      />
      <ellipse
        cx="52"
        cy="20"
        rx="7"
        ry="4"
        fill="#22c55e"
        transform="rotate(30 52 20)"
      />
      <ellipse cx="40" cy="22" rx="6" ry="3.5" fill="#4ade80" />
      <ellipse
        cx="34"
        cy="40"
        rx="5"
        ry="3"
        fill="#22c55e"
        transform="rotate(-20 34 40)"
      />
      <ellipse
        cx="46"
        cy="40"
        rx="5"
        ry="3"
        fill="#22c55e"
        transform="rotate(20 46 40)"
      />
    </svg>
  );
}

function CharacterSVG({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 80 100"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <ellipse cx="40" cy="82" rx="22" ry="5" fill="#27272a" />
      <rect x="26" y="40" width="28" height="42" rx="10" fill="#6366f1" />
      <circle cx="40" cy="32" r="16" fill="#fafaf9" />
      <circle cx="34" cy="32" r="1.8" fill="#18181b" />
      <circle cx="46" cy="32" r="1.8" fill="#18181b" />
      <path
        d="M35 38 Q 40 41, 45 38"
        stroke="#18181b"
        strokeWidth="1.5"
        fill="none"
        strokeLinecap="round"
      />
      <path
        d="M54 50 Q 64 45, 62 35"
        stroke="#fafaf9"
        strokeWidth="6"
        strokeLinecap="round"
        fill="none"
      />
      <circle cx="62" cy="33" r="4" fill="#fafaf9" />
    </svg>
  );
}

function useClock() {
  const [time, setTime] = useState(() => formatTime(new Date()));
  useEffect(() => {
    const id = setInterval(() => setTime(formatTime(new Date())), 1000);
    return () => clearInterval(id);
  }, []);
  return time;
}

function formatTime(d: Date) {
  let h = d.getHours();
  const m = d.getMinutes();
  const s = d.getSeconds();
  const ampm = h >= 12 ? "PM" : "AM";
  h = h % 12 || 12;
  const pad = (n: number) => n.toString().padStart(2, "0");
  return `${pad(h)}:${pad(m)}:${pad(s)} ${ampm}`;
}

export function Footer() {
  const time = useClock();
  return (
    <footer className="relative px-4 sm:px-6 lg:px-8 pt-12 pb-10 border-t border-zinc-800/70 mt-8 overflow-hidden">
      {/* Decorative illustrations */}
      <div className="absolute bottom-2 right-2 sm:right-6 pointer-events-none opacity-90">
        <PlantSVG className="w-14 h-20 sm:w-20 sm:h-28" />
      </div>
      <div className="absolute bottom-2 left-2 sm:left-6 pointer-events-none opacity-90">
        <CharacterSVG className="w-14 h-20 sm:w-20 sm:h-28" />
      </div>

      <div className="max-w-3xl mx-auto relative">
        <div className="text-center font-mono text-xs text-zinc-500">
          <span suppressHydrationWarning>{time}</span>
          <span className="mx-2 text-zinc-700">·</span>
          <span>India</span>
        </div>
        <div className="mt-4 flex items-center justify-center gap-1.5 text-[10px] font-mono text-zinc-600">
          <span>© 2026 Atishay Tuli · made with</span>
          <Heart className="w-3 h-3 text-rose-500/70 fill-rose-500/70" strokeWidth={0} />
          <span>· React, GSAP, Framer Motion & Lenis</span>
        </div>
      </div>
    </footer>
  );
}
