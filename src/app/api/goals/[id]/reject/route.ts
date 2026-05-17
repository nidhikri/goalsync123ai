import { NextResponse } from "next/server";
import { z } from "zod";

const schema = z.object({ comment: z.string().min(5) });

export async function POST(request: Request, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const parsed = schema.safeParse(await request.json());
  if (!parsed.success) {
    return NextResponse.json({ error: "Manager comment is required" }, { status: 400 });
  }
  return NextResponse.json({
    message: "Goal rejected with feedback",
    goalId: id,
    comment: parsed.data.comment
  });
}
