"use client";
import { useState } from "react";

export default function AIAnalyzerPage() {
  const [jobDescription, setJobDescription] = useState("");
  const [resumeText, setResumeText] = useState("");
  const [result, setResult] = useState<any>(null);
  const [loading, setLoading] = useState(false);

  async function analyze() {
    setLoading(true);
    const res = await fetch("/api/ai/analyze-job", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ jobDescription, resumeText })
    });
    setResult(await res.json());
    setLoading(false);
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold">AI Job Analyzer</h1>
        <p className="text-muted">Compare a job description with your resume and generate tailored next steps.</p>
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <textarea className="min-h-80 w-full" placeholder="Paste job description here..." value={jobDescription} onChange={e => setJobDescription(e.target.value)} />
        <textarea className="min-h-80 w-full" placeholder="Paste resume text here..." value={resumeText} onChange={e => setResumeText(e.target.value)} />
      </div>
      <button onClick={analyze} disabled={loading} className="bg-accent px-5 py-3 disabled:opacity-50">{loading ? "Analyzing..." : "Analyze Job"}</button>
      {result && (
        <div className="rounded-2xl border border-border bg-panel p-6 whitespace-pre-wrap">
          <h2 className="text-xl font-semibold mb-3">Analysis</h2>
          <pre className="text-sm overflow-auto">{JSON.stringify(result, null, 2)}</pre>
        </div>
      )}
    </div>
  );
}
