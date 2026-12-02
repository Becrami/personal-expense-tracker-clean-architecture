import { describe, it, expect } from "vitest";
import { Expense } from "../src/domain/entities/Expense.js";

describe("Entidad Expense", () => {
  it("debe registrar un gasto válido", () => {
    const expense = new Expense(
      100,
      "Alimentación",
      new Date(),
      "Compra de alimentos",
    );

    expect(expense.amount).toBe(100);
  });

  it("debe rechazar un monto igual a cero", () => {
    expect(() => {
      new Expense(0, "Alimentación", new Date(), "Compra");
    }).toThrow();
  });

  it("debe rechazar un monto superior a 600 Bs", () => {
    expect(() => {
      new Expense(700, "Alimentación", new Date(), "Compra");
    }).toThrow();
  });

  it("debe rechazar una fecha futura", () => {
    const futureDate = new Date();
    futureDate.setDate(futureDate.getDate() + 1);

    expect(() => {
      new Expense(100, "Alimentación", futureDate, "Compra");
    }).toThrow();
  });

  it("debe rechazar una descripción vacía", () => {
    expect(() => {
      new Expense(100, "Alimentación", new Date(), " ");
    }).toThrow();
  });
});
