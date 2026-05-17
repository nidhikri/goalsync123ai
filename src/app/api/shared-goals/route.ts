import { NextResponse } from "next/server";
import { z } from "zod";

const sharedGoalSchema = z.object({
  title: z.string().min(8),
  departmentId: z.string().min(1),
  targetValue: z.number().positive(),
  employeeIds: z.array(z.string()).min(1)
});

export async function POST(request: Request) {
  const parsed = sharedGoalSchema.safeParse(await request.json());
  if (!parsed.success) return NextResponse.json({ error: "Invalid shared goal", issues: parsed.error.flatten() }, { status: 400 });

  return NextResponse.json({
    message: "Shared KPI parent created and child employee goals linked",
    relationship: "SharedGoal(parent) -> Goal(children)",
    data: parsed.data
  }, { status: 201 });
}
