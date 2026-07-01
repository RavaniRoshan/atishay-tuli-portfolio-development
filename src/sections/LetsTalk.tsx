import { Copy, Check, Sparkles } from "lucide-react";
import { useState } from "react";
import { ChatBubble } from "../components/ChatBubble";
import { SectionLabel } from "../components/SectionLabel";
import { FadeIn } from "../components/FadeIn";

function GithubIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      className={className}
      fill="currentColor"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path d="M12 .5C5.65.5.5 5.65.5 12c0 5.08 3.29 9.39 7.86 10.91.58.1.79-.25.79-.56v-2c-3.2.7-3.88-1.36-3.88-1.36-.52-1.33-1.27-1.68-1.27-1.68-1.04-.71.08-.7.08-.7 1.15.08 1.76 1.18 1.76 1.18 1.03 1.76 2.7 1.25 3.36.96.1-.75.4-1.25.73-1.54-2.55-.29-5.24-1.28-5.24-5.69 0-1.26.45-2.29 1.18-3.1-.12-.29-.51-1.47.11-3.06 0 0 .96-.31 3.15 1.18a10.93 10.93 0 0 1 5.74 0c2.19-1.49 3.15-1.18 3.15-1.18.62 1.59.23 2.77.11 3.06.73.81 1.18 1.84 1.18 3.1 0 4.43-2.7 5.4-5.26 5.69.41.36.78 1.07.78 2.16v3.2c0 .31.21.67.8.56C20.21 21.39 23.5 17.08 23.5 12 23.5 5.65 18.35.5 12 .5z" />
    </svg>
  );
}

function LinkedinIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      className={className}
      fill="currentColor"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path d="M20.45 20.45h-3.55v-5.57c0-1.33-.03-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.36V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.38-1.85 3.61 0 4.27 2.37 4.27 5.46v6.28zM5.34 7.43a2.06 2.06 0 1 1 0-4.13 2.06 2.06 0 0 1 0 4.13zM7.12 20.45H3.56V9h3.56v11.45zM22.22 0H1.77C.79 0 0 .77 0 1.72v20.56C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.72V1.72C24 .77 23.2 0 22.22 0z" />
    </svg>
  );
}

const CONVERSATION: { side: "visitor" | "owner"; text: string }[] = [
  { side: "visitor", text: "yo your portfolio is clean af 🔥" },
  { side: "owner", text: "haha thanks 🙏 honestly i'm fully self-taught." },
  {
    side: "owner",
    text:
      "found something beautiful on the internet one day, got obsessed figuring out how it worked, and never really stopped.",
  },
  {
    side: "owner",
    text:
      "now i build premium, interactive sites that look good, feel fast, and actually rank.",
  },
  { side: "visitor", text: "what's your story?" },
  { side: "visitor", text: "i built a site with AI but it's kind of a mess 😅" },
  {
    side: "owner",
    text:
      "yes, don't worry, i'll save it 🙌 turning messy AI builds into premium sites is literally my thing.",
  },
  {
    side: "visitor",
    text: "can you clean it, fix it, and redesign it properly?",
  },
  { side: "visitor", text: "that's sick. how do i reach you?" },
  { side: "owner", text: "fastest way is email, keep it short 👇" },
  { side: "visitor", text: "nice, i'll connect." },
  { side: "owner", text: "peace ✌️" },
];

function EmailBlock() {
  const [copied, setCopied] = useState(false);
  const email = "atishaytuliiaf@gmail.com";

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    } catch {
      const ta = document.createElement("textarea");
      ta.value = email;
      document.body.appendChild(ta);
      ta.select();
      document.execCommand("copy");
      document.body.removeChild(ta);
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    }
  };

  return (
    <FadeIn delay={0.2}>
      <div className="relative group bg-zinc-900 border border-zinc-800 rounded-2xl px-4 py-3 flex items-center justify-between gap-3 max-w-md mx-auto hover:border-indigo-500/40 transition-colors">
        <div className="absolute inset-0 rounded-2xl bg-gradient-to-r from-indigo-500/0 via-indigo-500/0 to-indigo-500/0 group-hover:from-indigo-500/5 group-hover:via-transparent group-hover:to-indigo-500/5 transition-all duration-500 pointer-events-none" />
        <a
          href={`mailto:${email}`}
          className="relative font-mono text-sm text-zinc-200 hover:text-indigo-300 transition-colors truncate"
        >
          {email}
        </a>
        <button
          onClick={copy}
          aria-label="Copy email"
          className="relative p-1.5 rounded-md text-zinc-400 hover:text-zinc-100 hover:bg-zinc-800 transition-colors flex-shrink-0"
        >
          {copied ? (
            <Check className="w-4 h-4 text-emerald-400" strokeWidth={1.5} />
          ) : (
            <Copy className="w-4 h-4" strokeWidth={1.5} />
          )}
        </button>
      </div>
    </FadeIn>
  );
}

export function LetsTalk() {
  return (
    <section className="px-4 sm:px-6 lg:px-8 py-16 sm:py-20 lg:py-24">
      <div className="max-w-2xl mx-auto">
        <FadeIn>
          <div className="mb-8 text-center">
            <div className="inline-flex items-center gap-2 mb-3">
              <Sparkles className="w-3.5 h-3.5 text-indigo-400" strokeWidth={1.5} />
              <SectionLabel>Let's Talk</SectionLabel>
            </div>
            <p className="text-sm text-zinc-500">
              Real conversations. No forms. No funnels.
            </p>
          </div>
        </FadeIn>

        <div className="space-y-3 mb-10">
          {CONVERSATION.map((m, i) => (
            <ChatBubble key={i} side={m.side} index={i}>
              {m.text}
            </ChatBubble>
          ))}
        </div>

        <EmailBlock />

        <FadeIn delay={0.3}>
          <div className="mt-10 text-center">
            <p className="text-sm text-zinc-500 mb-4">
              or find me around here 👋
            </p>
            <div className="flex items-center justify-center gap-3 flex-wrap">
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noreferrer noopener"
                className="inline-flex items-center gap-2 bg-zinc-900 border border-zinc-800 text-zinc-300 text-sm px-4 py-2 rounded-full hover:bg-zinc-800 hover:border-zinc-700 transition-colors"
              >
                <LinkedinIcon className="w-4 h-4" />
                Connect on LinkedIn
              </a>
              <a
                href="https://github.com"
                target="_blank"
                rel="noreferrer noopener"
                className="inline-flex items-center gap-2 bg-zinc-900 border border-zinc-800 text-zinc-300 text-sm px-4 py-2 rounded-full hover:bg-zinc-800 hover:border-zinc-700 transition-colors"
              >
                <GithubIcon className="w-4 h-4" />
                Star me on GitHub
              </a>
            </div>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
