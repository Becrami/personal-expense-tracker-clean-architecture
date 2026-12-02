
import { Budget } from "../../domain/entities/Budget.js";
import type { Category } from "../../domain/entities/Expense.js";
import type { BudgetRepository } from "../ports/RepositoryPorts.js";

export class SetBudget {
  constructor(private readonly repository: BudgetRepository) {}

  async execute(category: Category, amount: number): Promise<void> {
    const budget = new Budget(category, amount);
    await this.repository.save(budget);
  }
}
