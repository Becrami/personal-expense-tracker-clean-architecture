
import { SQLiteExpenseRepository } from "./infrastructure/repositories/SQLiteExpenseRepository.js";
import { SQLiteBudgetRepository } from "./infrastructure/repositories/SQLiteBudgetRepository.js";

import { SetBudget } from "./application/use-cases/SetBudget.js";
import { RegisterExpense } from "./application/use-cases/RegisterExpense.js";
import { ListExpenses } from "./application/use-cases/ListExpenses.js";
import { GetMonthlySummary } from "./application/use-cases/GetMonthlySummary.js";

async function main(): Promise<void> {
  // Composición de dependencias
  const expenseRepository = new SQLiteExpenseRepository();
  const budgetRepository = new SQLiteBudgetRepository();

  const setBudget = new SetBudget(budgetRepository);
  const registerExpense = new RegisterExpense(expenseRepository);
  const listExpenses = new ListExpenses(expenseRepository);

  const monthlySummary = new GetMonthlySummary(
    expenseRepository,
    budgetRepository,
  );

  const today = new Date();
  const year = today.getFullYear();
  const month = today.getMonth() + 1;

  // Configurar presupuesto
  await setBudget.execute("Alimentación", 1000);

  // Evitar registrar repetidamente el mismo gasto de demostración
  const existingExpenses = await listExpenses.execute(year, month);

  const demoExpenseExists = existingExpenses.some(
    (expense) => expense.description === "Compra de alimentos",
  );

  if (!demoExpenseExists) {
    await registerExpense.execute(
      400,
      "Alimentación",
      today,
      "Compra de alimentos",
    );
  }

  // Consultar información
  const expenses = await listExpenses.execute(year, month);
  const summary = await monthlySummary.execute(year, month);

  console.log("=== CONTROL DE GASTOS PERSONALES ===");
  console.log("Responsable: Becket Ramiro Menchaca Velásquez");

  console.log("\nGastos registrados:");
  console.table(expenses);

  console.log("\nResumen mensual:");
  console.table(summary);
}

main().catch(console.error);
