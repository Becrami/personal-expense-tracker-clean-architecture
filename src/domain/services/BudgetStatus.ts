export type BudgetStatus =
  "OK" | "CERCA DEL LÍMITE" | "EXCEDIDO" | "SIN PRESUPUESTO";

export function calculateBudgetStatus(
  totalSpent: number,
  monthlyBudget?: number,
): BudgetStatus {
  if (monthlyBudget === undefined) {
    return "SIN PRESUPUESTO";
  }

  if (monthlyBudget <= 0 || totalSpent < 0) {
    throw new Error("Los montos no son válidos");
  }

  const percentage = (totalSpent / monthlyBudget) * 100;

  if (percentage > 100) {
    return "EXCEDIDO";
  }

  if (percentage >= 70) {
    return "CERCA DEL LÍMITE";
  }

  return "OK";
}
