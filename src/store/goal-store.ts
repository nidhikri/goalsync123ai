import { create } from "zustand";

export type AppRole = "employee" | "manager" | "admin";
export type GoalStatus = "Draft" | "Submitted" | "Approved" | "Rejected" | "Locked";
export type CheckInQuarter = "Q1" | "Q2" | "Q3" | "Q4";
export type ProgressMode = "MIN" | "MAX" | "TIMELINE" | "ZERO";

export type DemoGoal = {
  id: string;
  owner: string;
  title: string;
  description: string;
  thrustArea: string;
  uom: "Numeric" | "Percentage" | "Timeline" | "Zero-based";
  mode: ProgressMode;
  target: number;
  actual: number;
  weightage: number;
  status: GoalStatus;
  shared: boolean;
  completedQuarter: number;
};

type SharedGoal = {
  id: string;
  title: string;
  department: string;
  progress: number;
  children: { owner: string; weightage: number }[];
};

type AuditLog = {
  id: string;
  actor: string;
  action: string;
  detail: string;
  time: string;
};

type Notification = {
  id: string;
  title: string;
  body: string;
};

type TeamMember = {
  name: string;
  quarters: number[];
};

type GoalStore = {
  role: AppRole;
  goals: DemoGoal[];
  sharedGoals: SharedGoal[];
  auditLogs: AuditLog[];
  notifications: Notification[];
  team: TeamMember[];
  setRole: (role: AppRole) => void;
  addGoal: () => void;
  submitGoals: () => void;
  approveGoal: (id: string) => void;
  rejectGoal: (id: string) => void;
  updateWeightage: (id: string, weightage: number) => void;
  updateCheckIn: (id: string, quarter: CheckInQuarter) => void;
  syncSharedGoal: () => void;
};

const initialGoals: DemoGoal[] = [
  {
    id: "g-1",
    owner: "Ananya Rao",
    title: "Increase enterprise onboarding activation",
    description: "Lift 30-day onboarding activation for strategic accounts using success playbooks and lifecycle nudges.",
    thrustArea: "Customer Success",
    uom: "Percentage",
    mode: "MIN",
    target: 88,
    actual: 79,
    weightage: 30,
    status: "Submitted",
    shared: true,
    completedQuarter: 2
  },
  {
    id: "g-2",
    owner: "Ananya Rao",
    title: "Launch self-serve goal analytics pack",
    description: "Ship reusable analytics templates for managers to monitor team health without manual reporting.",
    thrustArea: "Productivity",
    uom: "Numeric",
    mode: "MIN",
    target: 10,
    actual: 8,
    weightage: 25,
    status: "Draft",
    shared: false,
    completedQuarter: 1
  },
  {
    id: "g-3",
    owner: "Ananya Rao",
    title: "Reduce critical support reopen rate",
    description: "Improve issue resolution quality and reduce reopen rate for priority customers.",
    thrustArea: "Operational Excellence",
    uom: "Percentage",
    mode: "MAX",
    target: 4,
    actual: 5,
    weightage: 25,
    status: "Draft",
    shared: false,
    completedQuarter: 1
  },
  {
    id: "g-4",
    owner: "Ananya Rao",
    title: "Maintain zero compliance misses",
    description: "Complete quarterly governance checks with no missed policy attestations.",
    thrustArea: "Governance",
    uom: "Zero-based",
    mode: "ZERO",
    target: 0,
    actual: 0,
    weightage: 20,
    status: "Approved",
    shared: false,
    completedQuarter: 3
  },
  {
    id: "g-5",
    owner: "Kabir Mehta",
    title: "Improve partner sourced pipeline",
    description: "Grow qualified partner sourced pipeline through co-selling plays.",
    thrustArea: "Growth",
    uom: "Numeric",
    mode: "MIN",
    target: 40,
    actual: 24,
    weightage: 40,
    status: "Submitted",
    shared: true,
    completedQuarter: 1
  },
  {
    id: "g-6",
    owner: "Ira Shah",
    title: "Close Q4 security remediation",
    description: "Resolve all high-priority audit findings before quarter close.",
    thrustArea: "Governance",
    uom: "Timeline",
    mode: "TIMELINE",
    target: 15,
    actual: 18,
    weightage: 35,
    status: "Rejected",
    shared: false,
    completedQuarter: 0
  }
];

const now = () => new Date().toLocaleString("en-IN", { dateStyle: "medium", timeStyle: "short" });

export const useGoalStore = create<GoalStore>((set) => ({
  role: "employee",
  goals: initialGoals,
  sharedGoals: [
    {
      id: "sg-1",
      title: "Improve customer onboarding activation",
      department: "Customer Success",
      progress: 79,
      children: [
        { owner: "Ananya Rao", weightage: 30 },
        { owner: "Kabir Mehta", weightage: 40 },
        { owner: "Ira Shah", weightage: 25 }
      ]
    }
  ],
  auditLogs: [
    { id: "a-1", actor: "Meera Iyer", action: "Goal sheet unlocked", detail: "Admin unlocked Ananya Rao Q4 sheet for correction.", time: "17 May, 09:10" },
    { id: "a-2", actor: "Rohan Sen", action: "Manager approval", detail: "Approved governance KPI and locked target fields.", time: "17 May, 09:24" },
    { id: "a-3", actor: "GoalSync AI", action: "Risk insight generated", detail: "Detected delayed security remediation goal.", time: "17 May, 09:31" }
  ],
  notifications: [
    { id: "n-1", title: "Pending manager approval", body: "3 submitted goals are waiting in the L1 approval queue." },
    { id: "n-2", title: "Q4 check-in due", body: "Employee achievement updates close in 5 business days." },
    { id: "n-3", title: "Escalation alert", body: "Security remediation is trending 12% below planned completion." }
  ],
  team: [
    { name: "Ananya Rao", quarters: [72, 78, 84, 88] },
    { name: "Kabir Mehta", quarters: [66, 69, 73, 75] },
    { name: "Ira Shah", quarters: [52, 58, 61, 64] },
    { name: "Dev Nair", quarters: [80, 83, 86, 90] }
  ],
  setRole: (role) => set({ role }),
  addGoal: () =>
    set((state) => ({
      goals: [
        ...state.goals,
        {
          id: `g-${crypto.randomUUID()}`,
          owner: "Ananya Rao",
          title: "New strategic goal",
          description: "Use the AI copilot to turn this into a measurable SMART goal.",
          thrustArea: "Growth",
          uom: "Numeric",
          mode: "MIN",
          target: 100,
          actual: 0,
          weightage: 10,
          status: "Draft",
          shared: false,
          completedQuarter: 0
        }
      ],
      auditLogs: [{ id: `a-${crypto.randomUUID()}`, actor: "Ananya Rao", action: "Goal draft created", detail: "Added a new goal to the active cycle.", time: now() }, ...state.auditLogs]
    })),
  submitGoals: () =>
    set((state) => ({
      goals: state.goals.map((goal) => (goal.owner === "Ananya Rao" && goal.status === "Draft" ? { ...goal, status: "Submitted" } : goal)),
      auditLogs: [{ id: `a-${crypto.randomUUID()}`, actor: "Ananya Rao", action: "Goal sheet submitted", detail: "Submitted Q4 goals for manager approval.", time: now() }, ...state.auditLogs]
    })),
  approveGoal: (id) =>
    set((state) => ({
      goals: state.goals.map((goal) => (goal.id === id ? { ...goal, status: "Approved" } : goal)),
      auditLogs: [{ id: `a-${crypto.randomUUID()}`, actor: "Rohan Sen", action: "Goal approved", detail: `Approved and locked goal ${id}.`, time: now() }, ...state.auditLogs]
    })),
  rejectGoal: (id) =>
    set((state) => ({
      goals: state.goals.map((goal) => (goal.id === id ? { ...goal, status: "Rejected" } : goal)),
      auditLogs: [{ id: `a-${crypto.randomUUID()}`, actor: "Rohan Sen", action: "Goal rejected", detail: `Returned goal ${id} with structured feedback.`, time: now() }, ...state.auditLogs]
    })),
  updateWeightage: (id, weightage) =>
    set((state) => ({
      goals: state.goals.map((goal) => (goal.id === id ? { ...goal, weightage } : goal))
    })),
  updateCheckIn: (id, quarter) =>
    set((state) => ({
      goals: state.goals.map((goal) =>
        goal.id === id
          ? { ...goal, actual: Math.min(goal.target, goal.actual + Math.ceil(goal.target * 0.08)), completedQuarter: ["Q1", "Q2", "Q3", "Q4"].indexOf(quarter) }
          : goal
      ),
      auditLogs: [{ id: `a-${crypto.randomUUID()}`, actor: "Ananya Rao", action: `${quarter} check-in updated`, detail: `Updated achievement for goal ${id}.`, time: now() }, ...state.auditLogs]
    })),
  syncSharedGoal: () =>
    set((state) => ({
      sharedGoals: state.sharedGoals.map((goal) => ({ ...goal, progress: Math.min(100, goal.progress + 7) })),
      goals: state.goals.map((goal) => (goal.shared ? { ...goal, actual: Math.min(goal.target, goal.actual + 6) } : goal)),
      auditLogs: [{ id: `a-${crypto.randomUUID()}`, actor: "Meera Iyer", action: "Shared KPI synced", detail: "Parent shared goal achievement cascaded to child employee goals.", time: now() }, ...state.auditLogs]
    }))
}));
