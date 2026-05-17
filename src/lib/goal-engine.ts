import { z } from "zod";

export const goalInputSchema = z.object({
  title: z.string().min(8),
  description: z.string().min(20),
  thrustArea: z.string().min(2),
  uom: z.enum(["NUMERIC", "PERCENTAGE", "TIMELINE", "ZERO_BASED"]),
  progressMode: z.enum(["MIN", "MAX", "TIMELINE", "ZERO"]),
  targetValue: z.number().nonnegative(),
  currentValue: z.number().nonnegative().default(0),
  weightage: z.number().int().min(10).max(100)
});

export const goalSheetSchema = z.object({
  goals: z.array(goalInputSchema).min(1).max(8)
}).superRefine((value, context) => {
  const weight = value.goals.reduce((sum, goal) => sum + goal.weightage, 0);
  if (weight !== 100) {
    context.addIssue({
      code: z.ZodIssueCode.custom,
      path: ["goals"],
      message: "Total goal weightage must equal exactly 100%."
    });
  }
});

export function calculateProgress(mode: "MIN" | "MAX" | "TIMELINE" | "ZERO", target: number, achievement: number) {
  if (mode === "ZERO") return achievement === 0 ? 100 : 0;
  if (mode === "MAX") return Math.min(100, Math.round((target / Math.max(achievement, 1)) * 100));
  if (mode === "TIMELINE") return achievement <= target ? 100 : 50;
  return Math.min(100, Math.round((achievement / Math.max(target, 1)) * 100));
}
