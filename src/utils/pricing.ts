import type { Product, CartLine } from "../types";
export const lineTotal = (product: Product, quantity: number) =>
  product.price * quantity;
export const getTotals = (products: Product[], lines: CartLine[]) => {
  const subtotal = lines.reduce(
    (sum, line) =>
      sum +
      (products.find((p) => p.id === line.productId)?.price ?? 0) *
        line.quantity,
    0,
  );
  const compare = lines.reduce((sum, line) => {
    const p = products.find((x) => x.id === line.productId);
    return sum + (p?.compareAt ?? p?.price ?? 0) * line.quantity;
  }, 0);
  return { subtotal, compare, savings: Math.max(0, compare - subtotal) };
};
export const money = (n: number) =>
  new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" }).format(
    n,
  );
