export function Card({ title, value, subtitle }: { title: string; value: string | number; subtitle?: string }) {
  return (
    <div className="rounded-2xl border border-border bg-panel p-5 shadow-soft">
      <div className="text-sm text-muted">{title}</div>
      <div className="mt-2 text-3xl font-semibold">{value}</div>
      {subtitle && <div className="mt-1 text-xs text-muted">{subtitle}</div>}
    </div>
  );
}
