interface CompatBadgeProps {
  level: "green" | "yellow" | "red" | "unknown";
  text?: string;
}

const CONFIG = {
  green: { icon: "●", label: "Compatible", color: "var(--bf-green)", bg: "rgba(92,214,138,0.12)" },
  yellow: { icon: "▲", label: "Potential issue", color: "var(--bf-amber)", bg: "rgba(245,181,86,0.12)" },
  red: { icon: "✕", label: "Incompatible", color: "var(--bf-red)", bg: "rgba(240,121,111,0.12)" },
  unknown: { icon: "?", label: "Compatibility requires verification", color: "var(--bf-muted)", bg: "rgba(138,147,166,0.12)" },
};

export default function CompatBadge({ level, text }: CompatBadgeProps) {
  const c = CONFIG[level];
  return (
    <span
      className="inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-medium font-mono-bf border"
      style={{ color: c.color, background: c.bg, borderColor: c.color + "40" }}
    >
      <span aria-hidden="true">{c.icon}</span>
      <span>{text ?? c.label}</span>
    </span>
  );
}
