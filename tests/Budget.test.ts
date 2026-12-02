import { describe, it, expect } from "vitest";
import { Budget } from "../src/domain/entities/Budget.js";
import { calculateBudgetStatus } from "../src/domain/services/BudgetStatus.js";

describe("Entidad Budget", () => {
  it("debe crear un presupuesto válido", () => {
    const budget = new Budget("Alimentación", 1000);
    expect(budget.amount).toBe(1000);
  });

  it("debe rechazar un presupuesto igual a cero", () => {
    expect(() => new Budget("Alimentación", 0)).toThrow();
  });

  it("debe permitir modificar un presupuesto", () => {
    const budget = new Budget("Alimentación", 1000);
    budget.updateAmount(1500);
    expect(budget.amount).toBe(1500);
  });
});

describe("Estado del presupuesto", () => {
  it("debe indicar OK por debajo del 70%", () => {
    expect(calculateBudgetStatus(400, 1000)).toBe("OK");
  });

  it("debe indicar CERCA DEL LÍMITE al alcanzar 70%", () => {
    expect(calculateBudgetStatus(700, 1000)).toBe("CERCA DEL LÍMITE");
  });

  it("debe indicar EXCEDIDO al superar el presupuesto", () => {
    expect(calculateBudgetStatus(1100, 1000)).toBe("EXCEDIDO");
  });

  it("debe indicar SIN PRESUPUESTO cuando no existe uno", () => {
    expect(calculateBudgetStatus(200)).toBe("SIN PRESUPUESTO");
  });
});
