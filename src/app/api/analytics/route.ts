import { NextResponse } from "next/server";

export async function GET() {
  return NextResponse.json({
    organizationCompletionRate: 84,
    pendingApprovals: 7,
    delayedEmployees: 3,
    managerEffectiveness: [
      { manager: "Rohan Sen", approvalSlaHours: 18, teamProgress: 82 },
      { manager: "Tara Kapoor", approvalSlaHours: 26, teamProgress: 76 }
    ],
    costControls: ["pagination", "selective projections", "serverless functions", "cached analytics snapshots"]
  });
}
