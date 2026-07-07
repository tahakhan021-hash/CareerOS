import OpenAI from "openai";
import { NextResponse } from "next/server";

const client = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });

export async function POST(req: Request) {
  const { jobDescription, resumeText } = await req.json();
  if (!jobDescription || !resumeText) return NextResponse.json({ error: "jobDescription and resumeText are required" }, { status: 400 });

  const prompt = `You are an expert healthcare product management career coach. Analyze the resume against the job description. Return JSON with: matchScore, strengths, gaps, missingKeywords, suggestedResumeEdits, bestResumePositioning, interviewPrepQuestions.\n\nResume:\n${resumeText}\n\nJob Description:\n${jobDescription}`;

  const completion = await client.chat.completions.create({
    model: "gpt-4o-mini",
    messages: [{ role: "user", content: prompt }],
    response_format: { type: "json_object" }
  });

  return NextResponse.json(JSON.parse(completion.choices[0].message.content || "{}"));
}
