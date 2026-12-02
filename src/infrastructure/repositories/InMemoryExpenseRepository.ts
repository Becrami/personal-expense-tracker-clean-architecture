import type { Expense } from "../../domain/entities/Expense.js";
import type { ExpenseRepository } from "../../application/use-cases/RegisterExpense.js";
import type { ExpenseQueryRepository } from "../../application/use-cases/ListExpenses.js";

export class InMemoryExpenseRepository
  implements ExpenseRepository, ExpenseQueryRepository
{
  private expenses: Expense[] = [];

  async save(expense: Expense): Promise<void> {
    this.expenses.push(expense);
  }

  async findByMonth(
    year: number,
    month: number,
    category?: Expense["category"],
  ): Promise<Expense[]> {
    return this.expenses.filter((expense) => {
      const matchesDate =
        expense.date.getFullYear() === year &&
        expense.date.getMonth() + 1 === month;

      const matchesCategory =
        category === undefined || expense.category === category;

      return matchesDate && matchesCategory;
    });
  }
}
