
import type { Budget } from "../../domain/entities/Budget.js";
import type { Category } from "../../domain/entities/Expense.js";
import type { BudgetRepository } from "../../application/ports/RepositoryPorts.js";

export class InMemoryBudgetRepository implements BudgetRepository {
  private budgets: Map<Category, Budget> = new Map();

  async save(budget: Budget): Promise<void> {
    this.budgets.set(budget.category, budget);
  }

  async findByCategory(category: Category): Promise<Budget | null> {
    return this.budgets.get(category) ?? null;
  }
}
