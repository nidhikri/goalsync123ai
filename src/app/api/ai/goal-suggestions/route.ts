import { NextResponse } from "next/server";
import { z } from "zod";

const schema = z.object({ prompt: z.string().min(4) });

export async function POST(request: Request) {
  const parsed = schema.safeParse(await request.json());
  if (!parsed.success) return NextResponse.json({ error: "Prompt is required" }, { status: 400 });

  if (!process.env.OPENAI_API_KEY) {
    return NextResponse.json({
      provider: "deterministic-fallback",
      qualityScore: 92,
      suggestion: `Increase ${parsed.data.prompt.toLowerCase()} from the current baseline to a measurable target by Q4, with monthly check-ins, clear owner accountability, and manager-reviewed evidence.`
    });
  }

  return NextResponse.json({
    provider: "openai-ready",
    message: "Wire the OpenAI client here for live SMART generation in production."
  });
}
