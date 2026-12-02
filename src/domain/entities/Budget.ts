import type { Category } from "./Expense.js";

export class Budget {
  static readonly ALERT_THRESHOLD = 70;

  private monthlyAmount: number;

  constructor(
    public readonly category: Category,
    amount: number,
  ) {
    this.validateAmount(amount);
    this.monthlyAmount = amount;
  }

  get amount(): number {
    return this.monthlyAmount;
  }

  updateAmount(newAmount: number): void {
    this.validateAmount(newAmount);
    this.monthlyAmount = newAmount;
  }

  private validateAmount(amount: number): void {
    if (!Number.isFinite(amount) || amount <= 0) {
      throw new Error("El presupuesto debe ser mayor a cero");
    }
  }
}
