
import { describe, it, expect, beforeEach, afterEach } from "vitest";
import Database from "better-sqlite3";
import { Budget } from "../src/domain/entities/Budget.js";
import { Expense } from "../src/domain/entities/Expense.js";
import { SQLiteExpenseRepository } from "../src/infrastructure/repositories/SQLiteExpenseRepository.js";
import { SQLiteBudgetRepository } from "../src/infrastructure/repositories/SQLiteBudgetRepository.js";

describe("SQLite repositories integration", () => {
  let expenseRepository: SQLiteExpenseRepository;
  let budgetRepository: SQLiteBudgetRepository;
  let testDatabase: Database.Database;

  beforeEach(() => {
    testDatabase = new Database(":memory:");

    testDatabase.exec(`
      CREATE TABLE expenses (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        amount REAL NOT NULL,
        category TEXT NOT NULL,
        date TEXT NOT NULL,
        description TEXT NOT NULL
      );

      CREATE TABLE budgets (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        category TEXT NOT NULL UNIQUE,
        amount REAL NOT NULL
      );
    `);

    expenseRepository = new SQLiteExpenseRepository(testDatabase);
    budgetRepository = new SQLiteBudgetRepository(testDatabase);
  });

  afterEach(() => {
    testDatabase.close();
  });

  it("should save and retrieve a budget", async () => {
    const budget = new Budget("Alimentación", 1000);

    await budgetRepository.save(budget);

    const result = await budgetRepository.findByCategory("Alimentación");

    expect(result).not.toBeNull();
    expect(result?.amount).toBe(1000);
  });

  it("should save and retrieve an expense", async () => {
    const expense = new Expense(
      100,
      "Alimentación",
      new Date(),
      "Compra de alimentos",
    );

    await expenseRepository.save(expense);

    const result = await expenseRepository.findByMonth(
      new Date().getFullYear(),
      new Date().getMonth() + 1,
    );

    expect(result).toHaveLength(1);

    const savedExpense = result[0];

    expect(savedExpense).toBeDefined();

    if (!savedExpense) {
    throw new Error("No se recuperó el gasto guardado");
}

    expect(savedExpense.amount).toBe(100);
    expect(savedExpense.description).toBe("Compra de alimentos");
  });
});
