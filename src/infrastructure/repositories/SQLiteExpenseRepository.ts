
import Database from "better-sqlite3";
import { Expense } from "../../domain/entities/Expense.js";
import type {
  ExpenseRepository,
  ExpenseQueryRepository,
} from "../../application/ports/RepositoryPorts.js";
import { database } from "../database/SQLiteDatabase.js";

interface ExpenseRow {
  id: number;
  amount: number;
  category: Expense["category"];
  date: string;
  description: string;
}

export class SQLiteExpenseRepository
  implements ExpenseRepository, ExpenseQueryRepository
{
  constructor(private readonly db: Database.Database = database) {}

  async save(expense: Expense): Promise<void> {
    this.db.prepare(`
      INSERT INTO expenses (amount, category, date, description)
      VALUES (?, ?, ?, ?)
    `).run(
      expense.amount,
      expense.category,
      expense.date.toISOString(),
      expense.description,
    );
  }

  async findByMonth(
    year: number,
    month: number,
    category?: Expense["category"],
  ): Promise<Expense[]> {
    const startDate = new Date(Date.UTC(year, month - 1, 1)).toISOString();
    const endDate = new Date(Date.UTC(year, month, 1)).toISOString();

    const rows = category
      ? this.db.prepare(`
          SELECT * FROM expenses
          WHERE date >= ? AND date < ? AND category = ?
          ORDER BY date
        `).all(startDate, endDate, category) as ExpenseRow[]
      : this.db.prepare(`
          SELECT * FROM expenses
          WHERE date >= ? AND date < ?
          ORDER BY date
        `).all(startDate, endDate) as ExpenseRow[];

    return rows.map(
      (row) =>
        new Expense(
          row.amount,
          row.category,
          new Date(row.date),
          row.description,
        ),
    );
  }
}
