import { resumes } from "@/lib/sample-data";

export default function ResumesPage() {
  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold">Resume Library</h1>
          <p className="text-muted">Store and compare resume versions by sector and region.</p>
        </div>
        <button className="bg-accent px-4 py-2">Upload Resume</button>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {resumes.map(resume => (
          <div key={resume.title} className="rounded-2xl border border-border bg-panel p-5">
            <div className="text-xl font-semibold">{resume.title}</div>
            <div className="text-sm text-muted mt-1">{resume.sector} • {resume.region} • {resume.version}</div>
            <div className="mt-4 flex gap-3 text-sm">
              <span>Used: {resume.usage}</span>
              <span>Interviews: {resume.interviews}</span>
              <span>Rate: {resume.usage ? Math.round((resume.interviews / resume.usage) * 100) : 0}%</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
