type Props = {
  href: string;
  children: React.ReactNode;
};

export function InlineBadge({ href, children }: Props) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer noopener"
      className="inline-flex items-center gap-1 bg-zinc-800/60 text-indigo-300 text-[10px] sm:text-xs px-2 py-0.5 rounded-full hover:bg-zinc-700 transition-colors"
      onClick={(e) => e.stopPropagation()}
    >
      {children}
    </a>
  );
}
