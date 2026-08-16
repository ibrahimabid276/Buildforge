"use client";

interface ScoreReadoutProps {
  label: string;
  value: number; // 0-100
  suffix?: string;
  color?: "teal" | "violet" | "amber";
  size?: "sm" | "md";
}

const SEGMENTS = 20;

const colorMap: Record<string, string> = {
  teal: "var(--bf-teal)",
  violet: "var(--bf-violet)",
  amber: "var(--bf-amber)",
};

export default function ScoreReadout({ label, value, suffix = "", color = "teal", size = "md" }: ScoreReadoutProps) {
  const filled = Math.round((Math.max(0, Math.min(100, value)) / 100) * SEGMENTS);
  const accent = colorMap[color];

  return (
    <div className="w-full">
      <div className="flex items-baseline justify-between mb-1.5">
        <span className={`text-xs uppercase tracking-wider text-[var(--bf-muted)] ${size === "sm" ? "text-[10px]" : ""}`}>{label}</span>
        <span className="font-mono-bf text-sm" style={{ color: accent }}>
          {value}
          {suffix}
        </span>
      </div>
      <div className="flex gap-[3px]" aria-hidden="true">
        {Array.from({ length: SEGMENTS }).map((_, i) => (
          <div
            key={i}
            className="h-2 flex-1 rounded-[1px]"
            style={{
              background: i < filled ? accent : "var(--bf-border)",
              opacity: i < filled ? 1 - (i / SEGMENTS) * 0.35 : 1,
            }}
          />
        ))}
      </div>
      <span className="sr-only">
        {label}: {value} out of 100
      </span>
    </div>
  );
}
