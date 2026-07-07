import { applications } from "@/lib/sample-data";
import { StatusBadge } from "@/components/status-badge";

export default function ApplicationsPage() {
  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold">Applications</h1>
          <p className="text-muted">Track jobs, resume used, status and follow-ups.</p>
        </div>
        <button className="bg-accent px-4 py-2">Add Application</button>
      </div>
      <div className="rounded-2xl border border-border bg-panel overflow-hidden">
        <table className="w-full text-sm">
          <thead className="bg-panel2 text-muted">
            <tr>
              <th className="text-left p-4">Company</th><th className="text-left p-4">Role</th><th className="text-left p-4">Country</th><th className="text-left p-4">Resume</th><th className="text-left p-4">Status</th><th className="text-left p-4">Follow-up</th>
            </tr>
          </thead>
          <tbody>
            {applications.map(app => (
              <tr key={app.company} className="border-t border-border">
                <td className="p-4 font-medium">{app.company}</td><td className="p-4">{app.role}</td><td className="p-4">{app.country}</td><td className="p-4">{app.resume}</td><td className="p-4"><StatusBadge status={app.status} /></td><td className="p-4">{app.followUp}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
