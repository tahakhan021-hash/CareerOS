import { Card } from "@/components/card";
import { applications, resumes, timeline } from "@/lib/sample-data";
import { daysBetween } from "@/lib/utils";

export default function DashboardPage() {
  const startDate = "2026-07-07";
  const interviews = applications.filter(a => ["Interview", "Recruiter Call", "Technical Interview", "Final Interview"].includes(a.status)).length;
  return (
    <div className="space-y-8">
      <section>
        <div className="text-sm text-muted">Welcome back, Taha</div>
        <h1 className="text-4xl font-bold tracking-tight">Your job search command center</h1>
      </section>

      <section className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card title="Days searching" value={daysBetween(startDate)} subtitle={`Started ${startDate}`} />
        <Card title="Applications" value={applications.length} subtitle="Across UAE, UK and Europe" />
        <Card title="Interviews" value={interviews} subtitle="Active pipeline" />
        <Card title="Resume versions" value={resumes.length} subtitle="Hospital, Insurance, Pharma" />
      </section>

      <section className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="rounded-2xl border border-border bg-panel p-6">
          <h2 className="text-xl font-semibold mb-4">Application Pipeline</h2>
          <div className="space-y-3">
            {applications.map(app => (
              <div key={app.company} className="flex justify-between items-center rounded-xl bg-panel2 p-4">
                <div>
                  <div className="font-medium">{app.company}</div>
                  <div className="text-sm text-muted">{app.role} • {app.country} • {app.sector}</div>
                </div>
                <span className="rounded-full bg-accent/20 px-3 py-1 text-xs">{app.status}</span>
              </div>
            ))}
          </div>
        </div>

        <div id="timeline" className="rounded-2xl border border-border bg-panel p-6">
          <h2 className="text-xl font-semibold mb-4">Timeline</h2>
          <div className="space-y-5">
            {timeline.map((event, index) => (
              <div key={index} className="flex gap-4">
                <div className="mt-1 h-3 w-3 rounded-full bg-accent" />
                <div>
                  <div className="text-sm text-muted">{event.date}</div>
                  <div className="font-medium">{event.title}</div>
                  <div className="text-xs text-muted uppercase tracking-wide">{event.type}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
