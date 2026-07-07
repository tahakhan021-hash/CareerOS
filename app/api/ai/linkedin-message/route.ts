import OpenAI from "openai";
import { NextResponse } from "next/server";
const client = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });

export async function POST(req: Request) {
  const { company, role, contactType } = await req.json();
  const completion = await client.chat.completions.create({
    model: "gpt-4o-mini",
    messages: [{ role: "user", content: `Write a short LinkedIn outreach message to a ${contactType || "hiring manager"} at ${company} for a ${role} role. Tone: professional, warm, direct. Under 90 words.` }]
  });
  return NextResponse.json({ message: completion.choices[0].message.content });
}
