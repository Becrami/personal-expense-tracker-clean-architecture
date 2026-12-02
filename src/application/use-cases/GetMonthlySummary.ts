
import type { Category } from "../../domain/entities/Expense.js";
import type {
  BudgetRepository,
  ExpenseQueryRepository,
} from "../ports/RepositoryPorts.js";
import { calculateBudgetStatus } from "../../domain/services/BudgetStatus.js";

export interface CategorySummary {
  category: Category;
  totalSpent: number;
  budget: number | null;
  remaining: number | null;
  status: string;
}

export class GetMonthlySummary {
  constructor(
    private readonly expenses: ExpenseQueryRepository,
    private readonly budgets: BudgetRepository,
  ) {}

  async execute(year: number, month: number): Promise<CategorySummary[]> {
    if (!Number.isInteger(year) || year < 1900) {
      throw new Error("El año no es válido");
    }

    if (!Number.isInteger(month) || month < 1 || month > 12) {
      throw new Error("El mes debe estar entre 1 y 12");
    }

    const categories: Category[] = [
      "Alimentación",
      "Transporte",
      "Vivienda",
      "Salud",
      "Educación",
    ];

    const expenses = await this.expenses.findByMonth(year, month);

    const summaries: CategorySummary[] = [];

    for (const category of categories) {
      const totalSpent = expenses
        .filter((expense) => expense.category === category)
        .reduce((total, expense) => total + expense.amount, 0);

      const budget = await this.budgets.findByCategory(category);

      summaries.push({
        category,
        totalSpent,
        budget: budget?.amount ?? null,
        remaining: budget ? budget.amount - totalSpent : null,
        status: calculateBudgetStatus(totalSpent, budget?.amount),
      });
    }

    return summaries;
  }
}
