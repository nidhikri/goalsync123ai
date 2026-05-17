import { PrismaClient, ProgressMode, Role, UomType } from "@prisma/client";
import bcrypt from "bcryptjs";

const prisma = new PrismaClient();

async function main() {
  const passwordHash = await bcrypt.hash("Password123", 10);
  const customerSuccess = await prisma.department.upsert({
    where: { name: "Customer Success" },
    update: {},
    create: { name: "Customer Success" }
  });

  const admin = await prisma.user.upsert({
    where: { email: "admin@goalsync.ai" },
    update: {},
    create: { name: "Meera Iyer", email: "admin@goalsync.ai", passwordHash, role: Role.ADMIN, title: "Head of HR", departmentId: customerSuccess.id }
  });

  const manager = await prisma.user.upsert({
    where: { email: "manager@goalsync.ai" },
    update: {},
    create: { name: "Rohan Sen", email: "manager@goalsync.ai", passwordHash, role: Role.MANAGER, title: "Director, Customer Success", departmentId: customerSuccess.id }
  });

  const employee = await prisma.user.upsert({
    where: { email: "employee@goalsync.ai" },
    update: { managerId: manager.id },
    create: { name: "Ananya Rao", email: "employee@goalsync.ai", passwordHash, role: Role.EMPLOYEE, title: "Customer Success Lead", departmentId: customerSuccess.id, managerId: manager.id }
  });

  const cycle = await prisma.cycle.upsert({
    where: { name: "Q4 FY26" },
    update: {},
    create: { name: "Q4 FY26", startsAt: new Date("2026-10-01"), endsAt: new Date("2026-12-31") }
  });

  const sharedGoal = await prisma.sharedGoal.create({
    data: {
      title: "Improve customer onboarding activation",
      description: "Parent KPI shared across Customer Success.",
      targetValue: 88,
      uom: UomType.PERCENTAGE,
      progressMode: ProgressMode.MIN,
      departmentId: customerSuccess.id,
      createdById: admin.id
    }
  });

  await prisma.goal.create({
    data: {
      title: sharedGoal.title,
      description: sharedGoal.description,
      thrustArea: "Customer Success",
      uom: UomType.PERCENTAGE,
      progressMode: ProgressMode.MIN,
      targetValue: sharedGoal.targetValue,
      currentValue: 79,
      weightage: 30,
      ownerId: employee.id,
      cycleId: cycle.id,
      sharedGoalId: sharedGoal.id
    }
  });
}

main()
  .finally(async () => {
    await prisma.$disconnect();
  });
