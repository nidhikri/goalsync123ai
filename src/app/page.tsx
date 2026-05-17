"use client";

import {
  Activity,
  Bell,
  Bot,
  Building2,
  CalendarClock,
  CheckCircle2,
  ChevronRight,
  ClipboardCheck,
  Download,
  Gauge,
  LayoutDashboard,
  Lock,
  Moon,
  Network,
  Plus,
  ShieldCheck,
  Sparkles,
  Sun,
  Target,
  Users,
  Wand2
} from "lucide-react";
import { motion } from "framer-motion";
import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis
} from "recharts";
import { toast } from "sonner";
import { useMemo, useState } from "react";
import { AppRole, CheckInQuarter, DemoGoal, GoalStatus, useGoalStore } from "@/store/goal-store";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Progress } from "@/components/ui/progress";
import { cn, exportCsv, progressForGoal } from "@/lib/utils";

const nav = [
  { id: "overview", label: "Overview", icon: LayoutDashboard },
  { id: "goals", label: "Goal Studio", icon: Target },
  { id: "checkins", label: "Quarterly Check-ins", icon: CalendarClock },
  { id: "shared", label: "Shared Goals", icon: Network },
  { id: "analytics", label: "Analytics", icon: Gauge },
  { id: "audit", label: "Audit Trail", icon: ShieldCheck },
  { id: "ai", label: "AI Copilot", icon: Bot }
] as const;

type NavId = (typeof nav)[number]["id"];

const roleCopy: Record<AppRole, string> = {
  employee: "Employee workspace with goal creation, check-ins, and SMART guidance.",
  manager: "Manager cockpit for approvals, inline edits, feedback, and team risk.",
  admin: "HR governance console for cycles, shared KPIs, unlocks, analytics, and audit."
};

export default function Home() {
  const [active, setActive] = useState<NavId>("overview");
  const [dark, setDark] = useState(false);
  const role = useGoalStore((state) => state.role);
  const setRole = useGoalStore((state) => state.setRole);
  const notifications = useGoalStore((state) => state.notifications);

  return (
    <main className={cn("min-h-screen enterprise-grid", dark && "dark")}>
      <div className="flex min-h-screen bg-slate-100/70 text-slate-950 dark:bg-slate-950/80 dark:text-slate-50">
        <aside className="hidden w-72 shrink-0 border-r bg-white/85 p-5 backdrop-blur-xl dark:border-white/10 dark:bg-slate-950/80 lg:block">
          <div className="flex items-center gap-3">
            <div className="grid h-11 w-11 place-items-center rounded-lg bg-indigo-600 text-white shadow-lg shadow-indigo-600/25">
              <Target className="h-5 w-5" />
            </div>
            <div>
              <p className="text-lg font-semibold tracking-tight">GoalSync AI</p>
              <p className="text-xs text-muted-foreground">Align Goals. Track Progress.</p>
            </div>
          </div>
          <div className="mt-8 space-y-1">
            {nav.map((item) => (
              <button
                key={item.id}
                onClick={() => setActive(item.id)}
                className={cn(
                  "flex w-full items-center gap-3 rounded-md px-3 py-2.5 text-sm font-medium text-muted-foreground transition",
                  active === item.id && "bg-primary text-primary-foreground shadow-md shadow-indigo-500/20",
                  active !== item.id && "hover:bg-muted hover:text-foreground"
                )}
              >
                <item.icon className="h-4 w-4" />
                {item.label}
              </button>
            ))}
          </div>
          <div className="mt-8 rounded-lg border bg-slate-50 p-4 dark:border-white/10 dark:bg-slate-900/70">
            <p className="text-xs font-semibold uppercase text-muted-foreground">Demo credentials</p>
            <div className="mt-3 space-y-2 text-xs">
              <Credential email="employee@goalsync.ai" />
              <Credential email="manager@goalsync.ai" />
              <Credential email="admin@goalsync.ai" />
              <p className="pt-1 text-muted-foreground">Password123</p>
            </div>
          </div>
        </aside>

        <section className="flex min-w-0 flex-1 flex-col">
          <header className="sticky top-0 z-20 border-b bg-white/80 px-4 py-3 backdrop-blur-xl dark:border-white/10 dark:bg-slate-950/75 md:px-6">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <div className="flex items-center gap-2 text-xs text-muted-foreground">
                  GoalSync AI <ChevronRight className="h-3 w-3" /> {nav.find((item) => item.id === active)?.label}
                </div>
                <h1 className="mt-1 text-2xl font-semibold tracking-tight">In-House Goal Setting & Tracking Portal</h1>
              </div>
              <div className="flex items-center gap-2">
                <RoleSwitcher value={role} onChange={setRole} />
                <Button variant="outline" size="icon" onClick={() => setDark((value) => !value)} aria-label="Toggle theme">
                  {dark ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
                </Button>
                <Button variant="outline" className="gap-2">
                  <Bell className="h-4 w-4" />
                  {notifications.length}
                </Button>
              </div>
            </div>
          </header>

          <div className="px-4 py-5 md:px-6">
            <motion.div
              key={`${role}-${active}`}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.28 }}
              className="mx-auto max-w-7xl space-y-5"
            >
              <Hero role={role} />
              <MobileNav active={active} setActive={setActive} />
              {active === "overview" && <Overview role={role} />}
              {active === "goals" && <GoalStudio />}
              {active === "checkins" && <CheckIns />}
              {active === "shared" && <SharedGoals />}
              {active === "analytics" && <Analytics />}
              {active === "audit" && <AuditTrail />}
              {active === "ai" && <AiCopilot />}
            </motion.div>
          </div>
        </section>
      </div>
    </main>
  );
}

function Credential({ email }: { email: string }) {
  return <div className="rounded-md border bg-white px-2 py-1.5 font-medium dark:border-white/10 dark:bg-slate-950">{email}</div>;
}

function RoleSwitcher({ value, onChange }: { value: AppRole; onChange: (role: AppRole) => void }) {
  return (
    <div className="flex rounded-lg border bg-white p-1 dark:border-white/10 dark:bg-slate-900">
      {(["employee", "manager", "admin"] as const).map((role) => (
        <button
          key={role}
          onClick={() => onChange(role)}
          className={cn(
            "rounded-md px-3 py-1.5 text-sm font-medium capitalize text-muted-foreground transition",
            value === role && "bg-slate-950 text-white dark:bg-white dark:text-slate-950"
          )}
        >
          {role}
        </button>
      ))}
    </div>
  );
}

function Hero({ role }: { role: AppRole }) {
  return (
    <section className="glass overflow-hidden rounded-xl p-5 md:p-6">
      <div className="flex flex-col justify-between gap-5 md:flex-row md:items-center">
        <div>
          <Badge className="bg-emerald-500/12 text-emerald-700 dark:text-emerald-300">Q4 FY26 active cycle</Badge>
          <h2 className="mt-3 max-w-3xl text-3xl font-semibold tracking-tight md:text-4xl">
            Align goals, approve faster, and surface performance risk before quarterly review.
          </h2>
          <p className="mt-3 max-w-2xl text-sm leading-6 text-muted-foreground">{roleCopy[role]}</p>
        </div>
        <div className="grid min-w-64 grid-cols-2 gap-3">
          <MiniMetric label="Org score" value="84%" tone="indigo" />
          <MiniMetric label="Approvals" value="7" tone="amber" />
          <MiniMetric label="At risk" value="3" tone="rose" />
          <MiniMetric label="Shared KPIs" value="12" tone="emerald" />
        </div>
      </div>
    </section>
  );
}

function MiniMetric({ label, value, tone }: { label: string; value: string; tone: "indigo" | "amber" | "rose" | "emerald" }) {
  const tones = {
    indigo: "from-indigo-500 to-blue-500",
    amber: "from-amber-400 to-orange-500",
    rose: "from-rose-500 to-pink-500",
    emerald: "from-emerald-500 to-teal-500"
  };
  return (
    <div className="rounded-lg border bg-white p-4 dark:border-white/10 dark:bg-slate-900">
      <div className={cn("mb-4 h-1.5 rounded-full bg-gradient-to-r", tones[tone])} />
      <p className="text-xs text-muted-foreground">{label}</p>
      <p className="text-2xl font-semibold">{value}</p>
    </div>
  );
}

function MobileNav({ active, setActive }: { active: NavId; setActive: (navId: NavId) => void }) {
  return (
    <div className="flex gap-2 overflow-x-auto pb-1 lg:hidden">
      {nav.map((item) => (
        <Button key={item.id} variant={active === item.id ? "default" : "outline"} onClick={() => setActive(item.id)} className="shrink-0 gap-2">
          <item.icon className="h-4 w-4" />
          {item.label}
        </Button>
      ))}
    </div>
  );
}

function Overview({ role }: { role: AppRole }) {
  const goals = useGoalStore((state) => state.goals);
  const team = useGoalStore((state) => state.team);
  const visibleGoals = role === "employee" ? goals.filter((goal) => goal.owner === "Ananya Rao") : goals;
  const avg = Math.round(visibleGoals.reduce((sum, goal) => sum + progressForGoal(goal), 0) / visibleGoals.length);
  const chart = [
    { month: "Jul", score: 58 },
    { month: "Aug", score: 64 },
    { month: "Sep", score: 71 },
    { month: "Oct", score: 76 },
    { month: "Nov", score: 82 },
    { month: "Dec", score: avg }
  ];

  return (
    <div className="grid gap-5 xl:grid-cols-[1.4fr_0.8fr]">
      <Card>
        <CardHeader className="flex-row items-center justify-between">
          <div>
            <CardTitle>{role === "employee" ? "My progress command center" : role === "manager" ? "Team performance cockpit" : "Organization analytics"}</CardTitle>
            <p className="text-sm text-muted-foreground">Real-time demo metrics update when goals, approvals, and check-ins change.</p>
          </div>
          <Button className="gap-2" onClick={() => toast.success("Report exported", { description: "CSV created for the active dashboard view." })}>
            <Download className="h-4 w-4" />
            Export
          </Button>
        </CardHeader>
        <CardContent>
          <div className="grid gap-4 md:grid-cols-4">
            <KpiCard icon={Target} label="Weighted progress" value={`${avg}%`} delta="+12% QoQ" />
            <KpiCard icon={ClipboardCheck} label="Approved goals" value={String(visibleGoals.filter((goal) => goal.status === "Approved").length)} delta="Locked" />
            <KpiCard icon={Activity} label="On track" value={String(visibleGoals.filter((goal) => progressForGoal(goal) >= 70).length)} delta="Live score" />
            <KpiCard icon={Users} label={role === "employee" ? "Shared KPIs" : "Employees"} value={role === "employee" ? "2" : String(team.length)} delta="Synced" />
          </div>
          <div className="mt-6 h-72">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={chart}>
                <defs>
                  <linearGradient id="score" x1="0" x2="0" y1="0" y2="1">
                    <stop offset="5%" stopColor="#4f46e5" stopOpacity={0.35} />
                    <stop offset="95%" stopColor="#10b981" stopOpacity={0.04} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(148, 163, 184, 0.22)" />
                <XAxis dataKey="month" />
                <YAxis domain={[0, 100]} />
                <Tooltip />
                <Area type="monotone" dataKey="score" stroke="#4f46e5" strokeWidth={3} fill="url(#score)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </CardContent>
      </Card>
      <div className="space-y-5">
        <NotificationsPanel />
        <TeamHeatmap />
      </div>
    </div>
  );
}

function KpiCard({ icon: Icon, label, value, delta }: { icon: typeof Target; label: string; value: string; delta: string }) {
  return (
    <div className="rounded-lg border bg-slate-50 p-4 dark:border-white/10 dark:bg-slate-900/80">
      <div className="mb-4 flex items-center justify-between">
        <div className="grid h-9 w-9 place-items-center rounded-lg bg-indigo-600/10 text-indigo-600">
          <Icon className="h-4 w-4" />
        </div>
        <Badge>{delta}</Badge>
      </div>
      <p className="text-sm text-muted-foreground">{label}</p>
      <p className="mt-1 text-3xl font-semibold">{value}</p>
    </div>
  );
}

function NotificationsPanel() {
  const notifications = useGoalStore((state) => state.notifications);
  return (
    <Card>
      <CardHeader>
        <CardTitle>Smart notifications</CardTitle>
      </CardHeader>
      <CardContent className="space-y-3">
        {notifications.map((item) => (
          <div key={item.id} className="rounded-lg border bg-white p-3 dark:border-white/10 dark:bg-slate-900">
            <div className="flex items-start gap-3">
              <div className="mt-0.5 grid h-8 w-8 place-items-center rounded-md bg-amber-500/12 text-amber-600">
                <Bell className="h-4 w-4" />
              </div>
              <div>
                <p className="text-sm font-semibold">{item.title}</p>
                <p className="text-xs leading-5 text-muted-foreground">{item.body}</p>
              </div>
            </div>
          </div>
        ))}
      </CardContent>
    </Card>
  );
}

function TeamHeatmap() {
  const team = useGoalStore((state) => state.team);
  return (
    <Card>
      <CardHeader>
        <CardTitle>Team progress heatmap</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-4 gap-2">
          {team.flatMap((person) =>
            person.quarters.map((score, index) => (
              <div
                key={`${person.name}-${index}`}
                title={`${person.name} Q${index + 1}: ${score}%`}
                className={cn(
                  "h-14 rounded-md border p-2 text-xs font-medium",
                  score >= 80 && "bg-emerald-500/18 text-emerald-700 dark:text-emerald-200",
                  score >= 60 && score < 80 && "bg-indigo-500/16 text-indigo-700 dark:text-indigo-200",
                  score < 60 && "bg-rose-500/16 text-rose-700 dark:text-rose-200"
                )}
              >
                <span>{person.name.split(" ")[0]}</span>
                <p className="text-lg font-semibold">{score}</p>
              </div>
            ))
          )}
        </div>
      </CardContent>
    </Card>
  );
}

function GoalStudio() {
  const goals = useGoalStore((state) => state.goals);
  const addGoal = useGoalStore((state) => state.addGoal);
  const submitGoals = useGoalStore((state) => state.submitGoals);
  const approveGoal = useGoalStore((state) => state.approveGoal);
  const rejectGoal = useGoalStore((state) => state.rejectGoal);
  const updateWeightage = useGoalStore((state) => state.updateWeightage);
  const role = useGoalStore((state) => state.role);
  const myGoals = goals.filter((goal) => goal.owner === "Ananya Rao");
  const totalWeight = myGoals.reduce((sum, goal) => sum + goal.weightage, 0);
  const validation = [
    { label: "Total weightage equals 100%", valid: totalWeight === 100 },
    { label: "Each goal is at least 10%", valid: myGoals.every((goal) => goal.weightage >= 10) },
    { label: "Maximum 8 goals", valid: myGoals.length <= 8 }
  ];
  const canSubmit = validation.every((item) => item.valid) && myGoals.length > 0;

  return (
    <div className="grid gap-5 xl:grid-cols-[1fr_360px]">
      <Card>
        <CardHeader className="flex-row items-center justify-between">
          <div>
            <CardTitle>Goal Studio</CardTitle>
            <p className="text-sm text-muted-foreground">Create, validate, submit, and approve goals in one demo-friendly workspace.</p>
          </div>
          <Button
            className="gap-2"
            disabled={myGoals.length >= 8}
            onClick={() => {
              addGoal();
              toast.success("Goal added", { description: "Validation recalculated instantly." });
            }}
          >
            <Plus className="h-4 w-4" />
            Add goal
          </Button>
        </CardHeader>
        <CardContent className="space-y-3">
          {goals.map((goal) => (
            <GoalRow key={goal.id} goal={goal} onWeight={updateWeightage} role={role} approveGoal={approveGoal} rejectGoal={rejectGoal} />
          ))}
        </CardContent>
      </Card>

      <div className="space-y-5">
        <Card>
          <CardHeader>
            <CardTitle>Real-time validation</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <div className="mb-2 flex justify-between text-sm">
                <span>Total weightage</span>
                <span className={cn("font-semibold", totalWeight === 100 ? "text-emerald-600" : "text-amber-600")}>{totalWeight}%</span>
              </div>
              <Progress value={Math.min(totalWeight, 100)} />
            </div>
            {validation.map((item) => (
              <div key={item.label} className="flex items-center gap-2 text-sm">
                <CheckCircle2 className={cn("h-4 w-4", item.valid ? "text-emerald-500" : "text-slate-300")} />
                {item.label}
              </div>
            ))}
            <Button
              className="w-full gap-2"
              disabled={!canSubmit}
              onClick={() => {
                submitGoals();
                toast.success("Goals submitted", { description: "Manager approval queue updated." });
              }}
            >
              <ClipboardCheck className="h-4 w-4" />
              Submit goals
            </Button>
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle>Manager approval lane</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3 text-sm text-muted-foreground">
            <p>Managers can approve, reject, comment, or edit weightage before locking goals. Approved goals become read-only.</p>
            <div className="rounded-lg border bg-emerald-500/10 p-3 text-emerald-700 dark:border-emerald-400/20 dark:text-emerald-300">
              Inline edits preserve audit history and trigger smart notifications.
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

function GoalRow({
  goal,
  role,
  onWeight,
  approveGoal,
  rejectGoal
}: {
  goal: DemoGoal;
  role: AppRole;
  onWeight: (id: string, weightage: number) => void;
  approveGoal: (id: string) => void;
  rejectGoal: (id: string) => void;
}) {
  const progress = progressForGoal(goal);
  const isLocked = goal.status === "Approved" || goal.status === "Locked";
  return (
    <div className="rounded-lg border bg-white p-4 dark:border-white/10 dark:bg-slate-900/80">
      <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-start">
        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-2">
            <Badge>{goal.thrustArea}</Badge>
            <StatusBadge status={goal.status} />
            {goal.shared && <Badge className="bg-blue-500/12 text-blue-700 dark:text-blue-300">Shared KPI</Badge>}
            {isLocked && <Lock className="h-4 w-4 text-muted-foreground" />}
          </div>
          <h3 className="mt-3 text-lg font-semibold">{goal.title}</h3>
          <p className="mt-1 text-sm leading-6 text-muted-foreground">{goal.description}</p>
          <div className="mt-4 grid gap-3 md:grid-cols-4">
            <Field label="UoM" value={goal.uom} />
            <Field label="Target" value={String(goal.target)} />
            <Field label="Actual" value={String(goal.actual)} />
            <Field label="Owner" value={goal.owner} />
          </div>
        </div>
        <div className="w-full space-y-3 lg:w-64">
          <div>
            <div className="mb-2 flex items-center justify-between text-sm">
              <span>Progress</span>
              <span className="font-semibold">{progress}%</span>
            </div>
            <Progress value={progress} />
          </div>
          <label className="block text-sm">
            <span className="text-muted-foreground">Weightage</span>
            <Input
              type="number"
              value={goal.weightage}
              min={10}
              max={100}
              disabled={isLocked || (goal.shared && role !== "employee" && role !== "manager")}
              onChange={(event) => onWeight(goal.id, Number(event.target.value))}
              className="mt-1"
            />
          </label>
          {role !== "employee" && (
            <div className="grid grid-cols-2 gap-2">
              <Button
                size="sm"
                onClick={() => {
                  approveGoal(goal.id);
                  toast.success("Goal approved and locked");
                }}
              >
                Approve
              </Button>
              <Button
                size="sm"
                variant="outline"
                onClick={() => {
                  rejectGoal(goal.id);
                  toast.error("Goal sent back with feedback");
                }}
              >
                Reject
              </Button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

function Field({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-md bg-slate-50 px-3 py-2 dark:bg-slate-950">
      <p className="text-xs text-muted-foreground">{label}</p>
      <p className="truncate text-sm font-medium">{value}</p>
    </div>
  );
}

function StatusBadge({ status }: { status: GoalStatus }) {
  const className = {
    Draft: "bg-slate-500/12 text-slate-700 dark:text-slate-300",
    Submitted: "bg-amber-500/12 text-amber-700 dark:text-amber-300",
    Approved: "bg-emerald-500/12 text-emerald-700 dark:text-emerald-300",
    Rejected: "bg-rose-500/12 text-rose-700 dark:text-rose-300",
    Locked: "bg-indigo-500/12 text-indigo-700 dark:text-indigo-300"
  }[status];
  return <Badge className={className}>{status}</Badge>;
}

function CheckIns() {
  const goals = useGoalStore((state) => state.goals);
  const updateCheckIn = useGoalStore((state) => state.updateCheckIn);
  const quarters: CheckInQuarter[] = ["Q1", "Q2", "Q3", "Q4"];
  return (
    <Card>
      <CardHeader>
        <CardTitle>Quarterly check-in timeline</CardTitle>
        <p className="text-sm text-muted-foreground">Employees update actuals; managers add structured review feedback and compare planned vs actual.</p>
      </CardHeader>
      <CardContent className="space-y-4">
        {goals.slice(0, 5).map((goal) => (
          <div key={goal.id} className="rounded-lg border bg-white p-4 dark:border-white/10 dark:bg-slate-900">
            <div className="flex flex-col justify-between gap-3 md:flex-row md:items-center">
              <div>
                <h3 className="font-semibold">{goal.title}</h3>
                <p className="text-sm text-muted-foreground">Target {goal.target} | Current {goal.actual} | Planned vs actual score {progressForGoal(goal)}%</p>
              </div>
              <Badge className="w-fit bg-indigo-500/12 text-indigo-700 dark:text-indigo-300">Manager reviewed</Badge>
            </div>
            <div className="mt-4 grid gap-3 md:grid-cols-4">
              {quarters.map((quarter, index) => (
                <button
                  key={quarter}
                  onClick={() => {
                    updateCheckIn(goal.id, quarter);
                    toast.success(`${quarter} check-in updated`, { description: "Dashboard analytics refreshed." });
                  }}
                  className={cn(
                    "rounded-lg border p-3 text-left transition hover:-translate-y-0.5 hover:shadow-md",
                    index <= goal.completedQuarter ? "bg-emerald-500/12 text-emerald-800 dark:text-emerald-200" : "bg-slate-50 dark:bg-slate-950"
                  )}
                >
                  <p className="text-sm font-semibold">{quarter}</p>
                  <p className="mt-1 text-xs text-muted-foreground">{index <= goal.completedQuarter ? "Completed" : "On Track"}</p>
                  <Progress className="mt-3" value={index <= goal.completedQuarter ? 100 : 45} />
                </button>
              ))}
            </div>
          </div>
        ))}
      </CardContent>
    </Card>
  );
}

function SharedGoals() {
  const shared = useGoalStore((state) => state.sharedGoals);
  const syncSharedGoal = useGoalStore((state) => state.syncSharedGoal);
  return (
    <div className="grid gap-5 lg:grid-cols-[0.9fr_1.1fr]">
      <Card>
        <CardHeader>
          <CardTitle>Admin shared KPI creator</CardTitle>
          <p className="text-sm text-muted-foreground">Parent department KPIs create read-only child goals for employees.</p>
        </CardHeader>
        <CardContent className="space-y-3">
          <Input value="Improve customer onboarding activation" readOnly />
          <Input value="Customer Success" readOnly />
          <Input value="Target: 88% activation within 30 days" readOnly />
          <Button
            className="w-full gap-2"
            onClick={() => {
              syncSharedGoal();
              toast.success("Shared KPI synced", { description: "All child achievements now mirror the parent KPI." });
            }}
          >
            <Network className="h-4 w-4" />
            Sync shared achievements
          </Button>
        </CardContent>
      </Card>
      <Card>
        <CardHeader>
          <CardTitle>Parent-child linking structure</CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          {shared.map((item) => (
            <div key={item.id} className="rounded-lg border bg-white p-4 dark:border-white/10 dark:bg-slate-900">
              <div className="flex items-center justify-between gap-3">
                <div>
                  <p className="font-semibold">{item.title}</p>
                  <p className="text-sm text-muted-foreground">{item.department} | Parent target is read-only for employees</p>
                </div>
                <Badge className="bg-emerald-500/12 text-emerald-700 dark:text-emerald-300">{item.progress}% synced</Badge>
              </div>
              <div className="mt-4 space-y-2">
                {item.children.map((child) => (
                  <div key={child.owner} className="flex items-center justify-between rounded-md bg-slate-50 px-3 py-2 text-sm dark:bg-slate-950">
                    <span>{child.owner}</span>
                    <span className="font-medium">Weightage editable: {child.weightage}%</span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </CardContent>
      </Card>
    </div>
  );
}

function Analytics() {
  const goals = useGoalStore((state) => state.goals);
  const distribution = [
    { name: "Growth", value: 35 },
    { name: "Customer", value: 28 },
    { name: "Operational", value: 22 },
    { name: "People", value: 15 }
  ];
  const bars = goals.slice(0, 6).map((goal) => ({ name: goal.owner.split(" ")[0], progress: progressForGoal(goal) }));
  return (
    <div className="grid gap-5 xl:grid-cols-2">
      <Card>
        <CardHeader>
          <CardTitle>Goal distribution analytics</CardTitle>
        </CardHeader>
        <CardContent className="h-80">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie data={distribution} dataKey="value" nameKey="name" innerRadius={72} outerRadius={110} paddingAngle={4}>
                {distribution.map((entry, index) => (
                  <Cell key={entry.name} fill={["#4f46e5", "#10b981", "#f59e0b", "#ec4899"][index]} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>
      <Card>
        <CardHeader>
          <CardTitle>Manager effectiveness metrics</CardTitle>
        </CardHeader>
        <CardContent className="h-80">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={bars}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(148, 163, 184, 0.22)" />
              <XAxis dataKey="name" />
              <YAxis domain={[0, 100]} />
              <Tooltip />
              <Bar dataKey="progress" fill="#4f46e5" radius={[8, 8, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>
    </div>
  );
}

function AuditTrail() {
  const auditLogs = useGoalStore((state) => state.auditLogs);
  return (
    <Card>
      <CardHeader className="flex-row items-center justify-between">
        <div>
          <CardTitle>Chronological audit timeline</CardTitle>
          <p className="text-sm text-muted-foreground">Every approval, unlock, check-in, and shared KPI sync is captured.</p>
        </div>
        <Button
          variant="outline"
          className="gap-2"
          onClick={() => exportCsv("goalsync-audit.csv", auditLogs)}
        >
          <Download className="h-4 w-4" />
          CSV
        </Button>
      </CardHeader>
      <CardContent>
        <div className="space-y-3">
          {auditLogs.map((log) => (
            <div key={log.id} className="flex gap-3 rounded-lg border bg-white p-4 dark:border-white/10 dark:bg-slate-900">
              <div className="mt-1 h-3 w-3 rounded-full bg-indigo-500 ring-4 ring-indigo-500/15" />
              <div className="min-w-0">
                <p className="font-semibold">{log.action}</p>
                <p className="text-sm text-muted-foreground">{log.actor} | {log.time} | {log.detail}</p>
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}

function AiCopilot() {
  const [prompt, setPrompt] = useState("Improve customer retention");
  const goals = useGoalStore((state) => state.goals);
  const insight = useMemo(() => {
    const risky = goals.filter((goal) => progressForGoal(goal) < 65);
    return `${risky.length} goals need manager attention. Recommend moving low-progress KPI owners into weekly coaching and reducing ambiguous metrics before Q4 close.`;
  }, [goals]);
  return (
    <div className="grid gap-5 lg:grid-cols-[0.9fr_1.1fr]">
      <Card>
        <CardHeader>
          <CardTitle>SMART goal generator</CardTitle>
          <p className="text-sm text-muted-foreground">Lightweight OpenAI-ready flow with deterministic fallback for hackathon demos.</p>
        </CardHeader>
        <CardContent className="space-y-3">
          <Input value={prompt} onChange={(event) => setPrompt(event.target.value)} />
          <Button
            className="w-full gap-2"
            onClick={() => toast.success("SMART goal generated", { description: "AI quality score: 92/100." })}
          >
            <Wand2 className="h-4 w-4" />
            Generate SMART KPI
          </Button>
          <div className="rounded-lg border bg-slate-50 p-4 dark:border-white/10 dark:bg-slate-950">
            <p className="text-sm font-semibold">Suggested goal</p>
            <p className="mt-2 text-sm leading-6 text-muted-foreground">
              Increase customer retention from 82% to 90% by the end of Q4 through proactive success playbooks, measured monthly by renewal cohort health.
            </p>
            <div className="mt-3 flex gap-2">
              <Badge>Specific</Badge>
              <Badge>Measurable</Badge>
              <Badge>Time-bound</Badge>
            </div>
          </div>
        </CardContent>
      </Card>
      <Card>
        <CardHeader>
          <CardTitle>AI performance insights</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="rounded-lg border bg-indigo-500/10 p-4 text-indigo-800 dark:border-indigo-400/20 dark:text-indigo-200">
            <div className="flex items-center gap-2 font-semibold">
              <Sparkles className="h-4 w-4" />
              Manager recommendation engine
            </div>
            <p className="mt-2 text-sm leading-6">{insight}</p>
          </div>
          {goals.slice(0, 4).map((goal) => (
            <div key={goal.id} className="rounded-lg border bg-white p-3 dark:border-white/10 dark:bg-slate-900">
              <div className="flex items-center justify-between gap-3">
                <p className="text-sm font-medium">{goal.title}</p>
                <Badge className={progressForGoal(goal) < 65 ? "bg-rose-500/12 text-rose-700 dark:text-rose-300" : "bg-emerald-500/12 text-emerald-700 dark:text-emerald-300"}>
                  {progressForGoal(goal) < 65 ? "Risk" : "Healthy"}
                </Badge>
              </div>
            </div>
          ))}
        </CardContent>
      </Card>
    </div>
  );
}
