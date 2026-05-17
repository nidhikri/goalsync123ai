import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import type { DemoGoal } from "@/store/goal-store";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function progressForGoal(goal: DemoGoal) {
  if (goal.mode === "ZERO") {
    return goal.actual === 0 ? 100 : 0;
  }
  if (goal.mode === "MAX") {
    return Math.max(0, Math.min(100, Math.round((goal.target / Math.max(goal.actual, 1)) * 100)));
  }
  if (goal.mode === "TIMELINE") {
    return goal.actual <= goal.target ? 100 : 55;
  }
  return Math.max(0, Math.min(100, Math.round((goal.actual / Math.max(goal.target, 1)) * 100)));
}

export function exportCsv<T extends Record<string, unknown>>(filename: string, rows: T[]) {
  if (!rows.length) return;
  const headers = Object.keys(rows[0]);
  const csv = [
    headers.join(","),
    ...rows.map((row) => headers.map((header) => JSON.stringify(row[header] ?? "")).join(","))
  ].join("\n");
  const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = filename;
  link.click();
  URL.revokeObjectURL(url);
}
