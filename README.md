# GoalSync AI

**Align Goals. Track Progress. Drive Performance.**

GoalSync AI is a production-style MVP for the AtomQuest Hackathon “In-House Goal Setting & Tracking Portal” problem statement. It is designed as an enterprise OKR/KPI SaaS product for employees, L1 managers, and HR admins.

## Demo Credentials

| Role | Email | Password |
| --- | --- | --- |
| Employee | employee@goalsync.ai | Password123 |
| Manager | manager@goalsync.ai | Password123 |
| Admin / HR | admin@goalsync.ai | Password123 |

The UI also includes a role switcher so judges can move through the full workflow without login friction during a live demo.

## Product Highlights

- Employee goal sheet creation with thrust areas, UoM, targets, weightage, drafts, and submit workflow.
- Real-time validation: total weightage must equal 100%, each goal is at least 10%, and the sheet caps at 8 goals.
- Manager approvals, rejection feedback, inline weight edits, and lock-after-approval behavior.
- Admin governance: shared KPI creation, cycle governance, unlock narrative, organization analytics, and audit timeline.
- Shared goals with parent-child relational design: `SharedGoal(parent) -> Goal(children)`.
- Quarterly check-ins for Q1, Q2, Q3, Q4 with planned vs actual tracking.
- Auto progress score engine for MIN, MAX, TIMELINE, and ZERO-based measurements.
- Dashboards for employee, manager, and admin views with Recharts visualizations.
- AI copilot flows for SMART goals, quality scoring, risk detection, and manager recommendations.
- Sonner notifications, CSV export, dark mode, responsive layout, and premium SaaS styling.

## Screenshots

Add screenshots here after running locally:

- `screenshots/employee-dashboard.png`
- `screenshots/manager-approvals.png`
- `screenshots/admin-analytics.png`
- `screenshots/shared-goals.png`

## Architecture

```mermaid
flowchart LR
  User["Employee / Manager / Admin"] --> Next["Next.js 15 App Router"]
  Next --> UI["shadcn/ui + Tailwind + Framer Motion"]
  Next --> API["REST Route Handlers"]
  API --> Auth["Auth.js / NextAuth RBAC"]
  API --> Prisma["Prisma ORM"]
  Prisma --> Postgres["Supabase PostgreSQL"]
  API --> AI["OpenAI API with deterministic fallback"]
  API --> Audit["Audit Log + Notifications"]
```

## Why This Stack

- **Next.js 15 App Router**: one deployable Vercel app for frontend and serverless APIs, keeping hackathon infrastructure simple.
- **TypeScript + Zod**: catches workflow and validation errors early, which improves demo reliability.
- **Tailwind + shadcn/ui**: fast, accessible, enterprise-quality UI without building a design system from scratch.
- **Framer Motion**: subtle transitions make role switching and dashboards feel polished.
- **Recharts**: fast charting for KPI dashboards with low implementation risk.
- **Zustand**: tiny state layer for the demo flow; simpler than Redux and easy to explain.
- **Prisma + PostgreSQL**: relational modeling for shared goals, audits, check-ins, and role ownership.
- **Auth.js**: standard credential/session approach with role-based access patterns.
- **Sonner**: modern toast notifications for validation, approvals, and sync feedback.

## Setup

```bash
cd goalsync-ai
npm install
cp .env.example .env
npm run prisma:generate
npm run prisma:migrate
npm run prisma:seed
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

For the fastest hackathon demo, the app runs with deterministic seeded client data even before connecting Postgres. The Prisma schema, seed file, and API routes are included to show the production path.

## Folder Structure

```text
src/
  app/
    api/
      ai/
      analytics/
      auth/
      check-ins/
      goals/
      shared-goals/
    globals.css
    layout.tsx
    page.tsx
  auth.ts
  components/ui/
  lib/
    goal-engine.ts
    prisma.ts
    utils.ts
  store/
    goal-store.ts
  types/
prisma/
  schema.prisma
  seed.ts
```

## Core Demo Flow

1. Switch to Employee and open Goal Studio.
2. Add a goal and show real-time validation.
3. Submit goals once weightage equals exactly 100%.
4. Switch to Manager and approve or reject goals.
5. Open Quarterly Check-ins and update actual achievement.
6. Open Analytics and show charts updating from workflow state.
7. Open Shared Goals and sync the parent KPI to child goals.
8. Open Audit Trail and export CSV.
9. Open AI Copilot and show SMART goal generation plus risk insights.
10. Switch to Admin and explain governance, cycles, shared goals, and auditability.

## Database Model

The Prisma schema includes:

- `User`, `Department`, `Cycle`
- `Goal`, `SharedGoal`
- `GoalCheckIn`, `QuarterlyReview`
- `ManagerComment`
- `AuditLog`, `Notification`

Shared goals use a relational parent-child structure. Admin-created department KPIs live in `SharedGoal`; employee-linked goals live in `Goal.sharedGoalId`. The parent owns read-only title and target fields, while child goals allow employee-specific weightage.

## Cost Optimization

- **Serverless deployment** on Vercel reduces idle infrastructure cost.
- **Supabase Postgres** avoids self-managed database operations.
- **Prisma indexed queries** support efficient lookups by role, department, status, quarter, cycle, and owner.
- **Pagination-ready APIs** prevent dashboard endpoints from loading entire organizations.
- **Lazy dashboard sections** can be split by route or dynamic import as the product grows.
- **Deterministic AI fallback** avoids OpenAI spend during demo and development.
- **Cached analytics snapshots** are recommended for org-wide reports instead of recalculating every request.

## Deployment

1. Create a Supabase Postgres database.
2. Set `DATABASE_URL`, `AUTH_SECRET`, `NEXTAUTH_URL`, and optional `OPENAI_API_KEY` in Vercel.
3. Run Prisma migration against Supabase.
4. Deploy the Next.js app to Vercel.
5. Seed demo users for the hackathon judging environment.

## Future Scale

- Add row-level RBAC checks to every API route.
- Move analytics to materialized views or cached summary tables.
- Add real notification delivery through email or Slack.
- Add approval SLA reporting and calibration workflows.
- Replace deterministic AI fallback with live OpenAI structured outputs.
- Add file exports for Excel/PDF board-review packets.
