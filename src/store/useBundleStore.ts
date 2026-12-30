import { create } from "zustand";
import type { CartLine } from "../types";
import products from "../data/products.json";
export const STORAGE_KEY = "ecomexperts-security-bundle-v1";
const seeded: CartLine[] = products.flatMap((p: any) =>
  p.initialQuantity
    ? [
        {
          productId: p.id,
          ...(p.variants?.length ? { variantId: p.variants[0].id } : {}),
          quantity: p.initialQuantity,
        },
      ]
    : [],
);
interface State {
  lines: CartLine[];
  activeVariants: Record<string, string>;
  activeStep: number;
  setStep: (step: number) => void;
  setVariant: (productId: string, variantId: string) => void;
  setQuantity: (
    productId: string,
    variantId: string | undefined,
    quantity: number,
  ) => void;
  save: () => void;
  restore: () => void;
  reset: () => void;
}
export const useBundleStore = create<State>((set, get) => ({
  lines: seeded,
  activeVariants: Object.fromEntries(
    products
      .filter((p: any) => p.variants?.length)
      .map((p: any) => [p.id, p.variants[0].id]),
  ),
  activeStep: 0,
  setStep: (activeStep) => set({ activeStep }),
  setVariant: (productId, variantId) =>
    set((s) => ({
      activeVariants: { ...s.activeVariants, [productId]: variantId },
    })),
  setQuantity: (productId, variantId, quantity) =>
    set((s) => {
      const normalizedQuantity = Math.max(0, Math.floor(quantity));

      const isSameLine = (line: CartLine) =>
        line.productId === productId &&
        (line.variantId ?? "") === (variantId ?? "");

      const existing = s.lines.some(isSameLine);

      const lines = existing
        ? s.lines.map((line) =>
            isSameLine(line) ? { ...line, quantity: normalizedQuantity } : line,
          )
        : normalizedQuantity > 0
          ? [
              ...s.lines,
              {
                productId,
                ...(variantId ? { variantId } : {}),
                quantity: normalizedQuantity,
              },
            ]
          : s.lines;

      return {
        lines: lines.filter((line) => line.quantity > 0),
      };
    }),
  save: () => {
    const s = get();
    localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify({
        lines: s.lines,
        activeVariants: s.activeVariants,
        activeStep: s.activeStep,
      }),
    );
  },
  restore: () => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        set({
          lines: Array.isArray(parsed.lines) ? parsed.lines : seeded,
          activeVariants: parsed.activeVariants ?? get().activeVariants,
          activeStep: parsed.activeStep ?? 0,
        });
      }
    } catch {
      localStorage.removeItem(STORAGE_KEY);
    }
  },
  reset: () => {
    localStorage.removeItem(STORAGE_KEY);
    set({ lines: seeded, activeStep: 0 });
  },
}));
