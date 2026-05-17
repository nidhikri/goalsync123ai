import { NextResponse } from "next/server";
import { goalSheetSchema } from "@/lib/goal-engine";

export async function GET() {
  return NextResponse.json({
    data: [
      {
        id: "g-1",
        title: "Increase enterprise onboarding activation",
        status: "SUBMITTED",
        weightage: 30
      }
    ],
    pagination: { page: 1, pageSize: 20, total: 1 }
  });
}

export async function POST(request: Request) {
  const body: unknown = await request.json();
  const parsed = goalSheetSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: "Validation failed", issues: parsed.error.flatten() }, { status: 400 });
  }
  return NextResponse.json({ message: "Goal sheet saved", data: parsed.data }, { status: 201 });
}
