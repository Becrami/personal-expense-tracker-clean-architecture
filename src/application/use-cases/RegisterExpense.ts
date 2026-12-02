import { Expense } from "../../domain/entities/Expense.js";

export interface ExpenseRepository {
  save(expense: Expense): Promise<void>;
}

export class RegisterExpense {
  constructor(private readonly repository: ExpenseRepository) {}

  async execute(
    amount: number,
    category: Expense["category"],
    date: Date,
    description: string,
  ): Promise<void> {
    const expense = new Expense(amount, category, date, description);

    await this.repository.save(expense);
  }
}
