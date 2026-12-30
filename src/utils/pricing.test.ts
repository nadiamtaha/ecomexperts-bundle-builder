import { describe, expect, it } from "vitest";
import type { CartLine, Product } from "../types";
import { getTotals, lineTotal, money } from "./pricing";

const catalog: Product[] = [
  {
    id: "camera",
    name: "Camera",
    description: "Test camera",
    category: "cameras",
    price: 27.98,
    compareAt: 35.98,
    image: "",
  },
  {
    id: "hub",
    name: "Hub",
    description: "Required hub",
    category: "sensors",
    price: 0,
    compareAt: 29.92,
    image: "",
  },
];

describe("pricing helpers", () => {
  it("calculates a line total from unit price and quantity", () => {
    expect(lineTotal(catalog[0], 2)).toBeCloseTo(55.96);
  });

  it("calculates subtotal, compare-at total, and savings across selected lines", () => {
    const lines: CartLine[] = [
      { productId: "camera", variantId: "white", quantity: 2 },
      { productId: "camera", variantId: "black", quantity: 1 },
      { productId: "hub", quantity: 1 },
    ];
    const totals = getTotals(catalog, lines);

    expect(totals.subtotal).toBeCloseTo(83.94, 2);
    expect(totals.compare).toBeCloseTo(137.86, 2);
    expect(totals.savings).toBeCloseTo(53.92, 2);
  });

  it("does not create negative savings when compare-at prices are lower", () => {
    const product = { ...catalog[0], compareAt: 20 };
    expect(
      getTotals([product], [{ productId: "camera", quantity: 1 }]).savings,
    ).toBe(0);
  });

  it("formats prices as USD", () => {
    expect(money(27.98)).toBe("$27.98");
  });
});
