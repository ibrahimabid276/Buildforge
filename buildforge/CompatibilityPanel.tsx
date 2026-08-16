import { CompatibilityResult } from "@/types";
import CompatBadge from "@/components/ui/CompatBadge";

export default function CompatibilityPanel({ result }: { result: CompatibilityResult }) {
  return (
    <div className="rounded-lg border border-[var(--bf-border)] bg-[var(--bf-surface)] p-5">
      <div className="flex items-center justify-between mb-4">
        <h3 className="font-display font-semibold">Compatibility</h3>
        <CompatBadge level={result.overall} text={result.overall === "green" ? "All checks passed" : undefined} />
      </div>
      <ul className="space-y-2.5">
        {result.issues.map((issue, i) => (
          <li key={i} className="flex items-start gap-2.5 text-sm">
            <span className="mt-0.5"><CompatBadge level={issue.level} text="" /></span>
            <span className="text-[var(--bf-muted)]">{issue.message}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
