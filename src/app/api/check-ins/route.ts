import { NextResponse } from "next/server";
import { z } from "zod";
import { calculateProgress } from "@/lib/goal-engine";

const checkInSchema = z.object({
  goalId: z.string(),
  quarter: z.enum(["Q1", "Q2", "Q3", "Q4"]),
  achievement: z.number().nonnegative(),
  target: z.number().nonnegative(),
  progressMode: z.enum(["MIN", "MAX", "TIMELINE", "ZERO"]),
  employeeNotes: z.string().optional()
});

export async function POST(request: Request) {
  const parsed = checkInSchema.safeParse(await request.json());
  if (!parsed.success) return NextResponse.json({ error: "Invalid check-in", issues: parsed.error.flatten() }, { status: 400 });

  return NextResponse.json({
    message: "Check-in saved",
    progressScore: calculateProgress(parsed.data.progressMode, parsed.data.target, parsed.data.achievement),
    data: parsed.data
  });
}
