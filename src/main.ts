import { InMemoryExpenseRepository } from "./infrastructure/repositories/InMemoryExpenseRepository.js";
import { InMemoryBudgetRepository } from "./infrastructure/repositories/InMemoryBudgetRepository.js";

import { SetBudget } from "./application/use-cases/SetBudget.js";
import { RegisterExpense } from "./application/use-cases/RegisterExpense.js";
import { ListExpenses } from "./application/use-cases/ListExpenses.js";
import { GetMonthlySummary } from "./application/use-cases/GetMonthlySummary.js";

async function main(): Promise<void> {
  const expenseRepository = new InMemoryExpenseRepository();
  const budgetRepository = new InMemoryBudgetRepository();

  const setBudget = new SetBudget(budgetRepository);
  const registerExpense = new RegisterExpense(expenseRepository);
  const listExpenses = new ListExpenses(expenseRepository);

  const monthlySummary = new GetMonthlySummary(
    expenseRepository,
    budgetRepository,
  );

  await setBudget.execute("Alimentación", 1000);

  await registerExpense.execute(
    400,
    "Alimentación",
    new Date(),
    "Compra de alimentos",
  );

  const expenses = await listExpenses.execute(
    new Date().getFullYear(),
    new Date().getMonth() + 1,
  );

  const summary = await monthlySummary.execute(
    new Date().getFullYear(),
    new Date().getMonth() + 1,
  );

  console.log("=== CONTROL DE GASTOS PERSONALES ===");
  console.log("Responsable: Becket Ramiro Menchaca Velásquez");

  console.log("\nGastos registrados:");
  console.table(expenses);

  console.log("\nResumen mensual:");
  console.table(summary);
}

main().catch(console.error);
