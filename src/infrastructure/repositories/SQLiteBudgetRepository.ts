
import Database from "better-sqlite3";
import { Budget } from "../../domain/entities/Budget.js";
import type { Category } from "../../domain/entities/Expense.js";
import type { BudgetRepository } from "../../application/ports/RepositoryPorts.js";
import { database } from "../database/SQLiteDatabase.js";

interface BudgetRow {
  id: number;
  category: Category;
  amount: number;
}

export class SQLiteBudgetRepository implements BudgetRepository {
  constructor(private readonly db: Database.Database = database) {}

  async save(budget: Budget): Promise<void> {
    this.db.prepare(`
      INSERT INTO budgets (category, amount)
      VALUES (?, ?)
      ON CONFLICT(category)
      DO UPDATE SET amount = excluded.amount
    `).run(budget.category, budget.amount);
  }

  async findByCategory(category: Category): Promise<Budget | null> {
    const row = this.db
      .prepare("SELECT * FROM budgets WHERE category = ?")
      .get(category) as BudgetRow | undefined;

    if (!row) {
      return null;
    }

    return new Budget(row.category, row.amount);
  }
}
