import type { Expense, Category } from "../../domain/entities/Expense.js";

export interface ExpenseQueryRepository {
  findByMonth(
    year: number,
    month: number,
    category?: Category,
  ): Promise<Expense[]>;
}

export class ListExpenses {
  constructor(private readonly repository: ExpenseQueryRepository) {}

  async execute(
    year: number,
    month: number,
    category?: Category,
  ): Promise<Expense[]> {
    if (month < 1 || month > 12) {
      throw new Error("El mes debe estar entre 1 y 12");
    }

    return this.repository.findByMonth(year, month, category);
  }
}
