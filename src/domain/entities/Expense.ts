export const CATEGORIES = [
  "Alimentación",
  "Transporte",
  "Vivienda",
  "Salud",
  "Educación",
] as const;

export type Category = (typeof CATEGORIES)[number];

export class Expense {
  private static readonly MAX_AMOUNT = 600;

  constructor(
    public readonly amount: number,
    public readonly category: Category,
    public readonly date: Date,
    public readonly description: string,
  ) {
    if (amount <= 0) {
      throw new Error("El monto debe ser mayor a cero");
    }

    if (amount > Expense.MAX_AMOUNT) {
      throw new Error("El gasto supera el máximo permitido de 600 Bs");
    }

    if (!CATEGORIES.includes(category)) {
      throw new Error("La categoría no es válida");
    }

    if (date > new Date()) {
      throw new Error("La fecha del gasto no puede ser futura");
    }

    if (!description.trim()) {
      throw new Error("La descripción es obligatoria");
    }
  }
}
