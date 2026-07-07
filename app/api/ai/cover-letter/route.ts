import OpenAI from "openai";
import { NextResponse } from "next/server";
const client = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });

export async function POST(req: Request) {
  const { company, role, jobDescription, resumeText } = await req.json();
  const completion = await client.chat.completions.create({
    model: "gpt-4o-mini",
    messages: [{ role: "user", content: `Write a concise tailored cover letter for ${role} at ${company}. Focus on healthcare product leadership, UAE/EU/UK relevance, compliance, integrations and measurable impact.\nResume:\n${resumeText}\nJD:\n${jobDescription}` }]
  });
  return NextResponse.json({ coverLetter: completion.choices[0].message.content });
}
