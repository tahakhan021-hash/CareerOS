export function StatusBadge({ status }: { status: string }) {
  return <span className="rounded-full bg-accent/20 text-purple-200 px-3 py-1 text-xs">{status}</span>;
}
