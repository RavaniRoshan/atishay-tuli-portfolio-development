type Props = {
  value: string;
  label: string;
  align?: "left" | "right";
};

export function MetricPill({ value, label, align = "left" }: Props) {
  return (
    <div
      className={`font-mono text-xs leading-tight ${
        align === "right" ? "text-right" : "text-left"
      }`}
    >
      <span className="block text-zinc-200">{value}</span>
      <span className="block text-zinc-500">{label}</span>
    </div>
  );
}

export function YearPill({ year, align = "left" }: { year: string; align?: "left" | "right" }) {
  return (
    <div
      className={`font-mono text-xs leading-tight ${
        align === "right" ? "text-right" : "text-left"
      }`}
    >
      <span className="block text-zinc-200">{year}</span>
      <span className="block text-zinc-500">—</span>
    </div>
  );
}
