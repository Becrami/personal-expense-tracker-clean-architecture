
import type { Budget } from "../../domain/entities/Budget.js";
import type {
  Category,
  Expense,
} from "../../domain/entities/Expense.js";

// Contrato para guardar y consultar presupuestos.
export interface BudgetRepository {
  save(budget: Budget): Promise<void>;
  findByCategory(category: Category): Promise<Budget | null>;
}

// Contrato para registrar gastos.
export interface ExpenseRepository {
  save(expense: Expense): Promise<void>;
}

// Contrato para consultar gastos.
export interface ExpenseQueryRepository {
  findByMonth(
    year: number,
    month: number,
    category?: Category,
  ): Promise<Expense[]>;
}
