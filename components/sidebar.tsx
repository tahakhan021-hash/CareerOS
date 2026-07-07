import Link from "next/link";
import { BarChart3, Briefcase, Contact, FileText, Sparkles, Settings, CalendarClock, Mic } from "lucide-react";

const items = [
  ["Dashboard", "/dashboard", BarChart3],
  ["Applications", "/applications", Briefcase],
  ["Resumes", "/resumes", FileText],
  ["Contacts", "/contacts", Contact],
  ["Interviews", "/interviews", Mic],
  ["AI Analyzer", "/ai-analyzer", Sparkles],
  ["Timeline", "/dashboard#timeline", CalendarClock],
  ["Settings", "/settings", Settings]
] as const;

export function Sidebar() {
  return (
    <aside className="w-72 border-r border-border bg-panel/80 p-5 min-h-screen sticky top-0">
      <div className="mb-8">
        <div className="text-2xl font-bold tracking-tight">CareerOS</div>
        <div className="text-sm text-muted">Job search operating system</div>
      </div>
      <nav className="space-y-1">
        {items.map(([label, href, Icon]) => (
          <Link key={label} href={href} className="flex items-center gap-3 px-3 py-2 rounded-xl text-sm hover:bg-panel2 transition">
            <Icon size={18} /> {label}
          </Link>
        ))}
      </nav>
    </aside>
  );
}
