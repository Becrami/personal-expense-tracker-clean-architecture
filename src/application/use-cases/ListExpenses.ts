
import type { Expense, Category } from "../../domain/entities/Expense.js";
import type { ExpenseQueryRepository } from "../ports/RepositoryPorts.js";

export class ListExpenses {
  constructor(private readonly repository: ExpenseQueryRepository) {}

  async execute(
    year: number,
    month: number,
    category?: Category,
  ): Promise<Expense[]> {
    if (!Number.isInteger(year) || year < 1900) {
      throw new Error("El año no es válido");
    }

    if (!Number.isInteger(month) || month < 1 || month > 12) {
      throw new Error("El mes debe estar entre 1 y 12");
    }

    return this.repository.findByMonth(year, month, category);
  }
}
