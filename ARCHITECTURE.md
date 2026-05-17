# Architecture Decisions

## Project Architecture

GoalSync AI uses a modular monolith. For a hackathon, this is more reliable and easier to demo than microservices because UI, REST APIs, authentication, validation, and data access are all deployed together on Vercel.

The app still keeps production boundaries:

- `app/api/*` owns REST endpoints.
- `lib/goal-engine.ts` owns validation and score calculations.
- `prisma/schema.prisma` owns relational data design.
- `store/goal-store.ts` powers the smooth demo state.
- `components/ui/*` provides reusable shadcn-style primitives.

## Authentication Setup

Auth.js credentials are used because the problem statement requires demo credentials and role-based authentication. OAuth would be more realistic for enterprise SSO, but it adds setup risk during judging. Auth.js keeps the upgrade path open for Azure AD or Google Workspace later.

## Prisma Schema

PostgreSQL plus Prisma was chosen because the strongest feature, shared goals, needs relational integrity:

- One `SharedGoal` parent can link to many employee `Goal` children.
- Check-ins are unique by `goalId + quarter`.
- Audit logs reference actors and optionally affected goals.
- Department, manager, cycle, status, and quarter indexes support dashboard queries.

## Dashboard Layouts

The UI is optimized around the judge demo path. A persistent sidebar, sticky topbar, breadcrumbs, role switcher, dashboard cards, heatmaps, and animated charts help evaluators understand the workflow instantly.

The app avoids a landing page because the product experience itself should be the first screen.

## Core Workflows

### Employee

Employees draft goals, manage weightage, see validation, submit goals, and complete quarterly check-ins.

### Manager

Managers approve or reject submitted goals, edit weightage before approval, add feedback, and monitor team risk.

### Admin / HR

Admins govern cycles, create shared department KPIs, unlock sheets, inspect audit logs, and review organization analytics.

## AI Enhancements

The AI routes are OpenAI-ready but include deterministic fallback responses. This keeps the demo reliable and cost-controlled. In production, the `/api/ai/goal-suggestions` endpoint can call OpenAI structured outputs for SMART goals, quality scores, risk predictions, and review summaries.

## Deployment

Vercel is used for the frontend and serverless route handlers. Supabase Postgres is used for the database. This pairing is low-cost, fast to deploy, and easy for judges to understand.

## Why Not Overengineer

Microservices, queues, and event streams are unnecessary for this MVP. The core scoring criteria reward a flawless workflow, premium UX, clear architecture, and adherence to the BRD. The design keeps enough structure to scale while staying simple enough to present confidently.
