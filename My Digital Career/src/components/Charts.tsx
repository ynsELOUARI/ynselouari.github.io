type BarRow = { label: string; value: number; suffix?: string; tone?: "emerald" | "amber" | "danger" };

const toneClass: Record<string, string> = {
  emerald: "bg-emerald-accent",
  amber: "bg-amber-accent",
  danger: "bg-danger-accent",
};

export function BarChart({ rows, max }: { rows: BarRow[]; max?: number }) {
  const peak = max ?? Math.max(...rows.map((r) => r.value));
  return (
    <div className="space-y-3">
      {rows.map((row) => (
        <div key={row.label} className="grid grid-cols-[8.5rem_1fr_4rem] items-center gap-3">
          <span className="truncate text-xs text-muted-foreground">{row.label}</span>
          <div className="h-2.5 overflow-hidden rounded-full bg-secondary">
            <div
              className={`h-full rounded-full ${toneClass[row.tone ?? "emerald"]}`}
              style={{ width: `${Math.max(2, (row.value / peak) * 100)}%` }}
            />
          </div>
          <span className="text-right font-mono text-xs text-foreground">
            {row.value}
            {row.suffix ?? ""}
          </span>
        </div>
      ))}
    </div>
  );
}

export function Metric({ value, label }: { value: string; label: string }) {
  return (
    <div className="panel p-4">
      <div className="font-display text-2xl text-foreground">{value}</div>
      <div className="mt-1 text-xs text-muted-foreground">{label}</div>
    </div>
  );
}

export function LineChart({
  series,
  labels,
  height = 120,
}: {
  series: { name: string; points: number[]; tone?: "emerald" | "amber" }[];
  labels?: [string, string];
  height?: number;
}) {
  const all = series.flatMap((s) => s.points);
  const min = Math.min(...all);
  const max = Math.max(...all);
  const span = max - min || 1;
  const stroke: Record<string, string> = {
    emerald: "var(--emerald-accent, #34d399)",
    amber: "var(--amber-accent, #fbbf24)",
  };
  return (
    <div>
      <svg viewBox={`0 0 100 ${height}`} preserveAspectRatio="none" className="h-32 w-full">
        {series.map((s) => {
          const d = s.points
            .map((p, i) => {
              const x = (i / (s.points.length - 1)) * 100;
              const y = height - ((p - min) / span) * (height - 10) - 5;
              return `${i === 0 ? "M" : "L"}${x.toFixed(2)},${y.toFixed(2)}`;
            })
            .join(" ");
          return (
            <path
              key={s.name}
              d={d}
              fill="none"
              stroke={stroke[s.tone ?? "emerald"]}
              strokeWidth={s.tone === "amber" ? 1.6 : 1.2}
              strokeDasharray={s.tone === "amber" ? "3 2" : undefined}
              vectorEffect="non-scaling-stroke"
            />
          );
        })}
      </svg>
      <div className="mt-2 flex items-center justify-between text-[11px] text-muted-foreground">
        <span>{labels?.[0]}</span>
        <span className="flex gap-3 font-mono">
          {series.map((s) => (
            <span key={s.name} className={s.tone === "amber" ? "text-amber-accent" : "text-emerald-accent"}>
              {s.name}
            </span>
          ))}
        </span>
        <span>{labels?.[1]}</span>
      </div>
    </div>
  );
}
