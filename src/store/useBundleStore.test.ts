import { beforeEach, describe, expect, it } from "vitest";
import { useBundleStore, STORAGE_KEY } from "./useBundleStore";

const getState = () => useBundleStore.getState();

// Cart line identity helpers
const isSameCartLine = (
  a: { productId: string; variantId?: string },
  b: { productId: string; variantId?: string },
) =>
  a.productId === b.productId &&
  (a.variantId ?? "default") === (b.variantId ?? "default");

const getCartLineKey = (line: { productId: string; variantId?: string }) =>
  `${line.productId}:${line.variantId ?? "default"}`;

beforeEach(() => {
  localStorage.clear();
  getState().reset();
});

describe("cart line identity", () => {
  it("treats different variants of the same product as separate lines", () => {
    const red = { productId: "cam-v4", variantId: "red" };
    const blue = { productId: "cam-v4", variantId: "blue" };

    expect(isSameCartLine(red, blue)).toBe(false);
    expect(getCartLineKey(red)).not.toBe(getCartLineKey(blue));
  });

  it("treats the same product and variant as one line", () => {
    expect(
      isSameCartLine(
        { productId: "cam-v4", variantId: "red" },
        { productId: "cam-v4", variantId: "red" },
      ),
    ).toBe(true);
  });

  it("uses a stable default identity for products without variants", () => {
    expect(
      isSameCartLine(
        { productId: "doorbell" },
        { productId: "doorbell", variantId: undefined },
      ),
    ).toBe(true);
  });
});

describe("bundle quantity updates", () => {
  it("keeps quantities for two variants independent", () => {
    getState().setQuantity("cam-v4", "red", 2);
    getState().setQuantity("cam-v4", "blue", 1);

    expect(getState().lines).toContainEqual({
      productId: "cam-v4",
      variantId: "red",
      quantity: 2,
    });

    expect(getState().lines).toContainEqual({
      productId: "cam-v4",
      variantId: "blue",
      quantity: 1,
    });
  });

  it("updates only the requested variant quantity", () => {
    getState().setQuantity("cam-v4", "red", 2);
    getState().setQuantity("cam-v4", "blue", 3);
    getState().setQuantity("cam-v4", "red", 4);

    expect(
      getState().lines.find((line) => line.variantId === "red")?.quantity,
    ).toBe(4);

    expect(
      getState().lines.find((line) => line.variantId === "blue")?.quantity,
    ).toBe(3);
  });

  it("removes a line when its quantity reaches zero", () => {
    getState().setQuantity("doorbell", undefined, 2);
    getState().setQuantity("doorbell", undefined, 0);

    expect(getState().lines.some((line) => line.productId === "doorbell")).toBe(
      false,
    );
  });

  it("normalizes quantities to non-negative whole numbers", () => {
    getState().setQuantity("doorbell", undefined, 2.8);

    expect(
      getState().lines.find((line) => line.productId === "doorbell")?.quantity,
    ).toBe(2);

    getState().setQuantity("doorbell", undefined, -1);

    expect(getState().lines.some((line) => line.productId === "doorbell")).toBe(
      false,
    );
  });
});

describe("bundle persistence", () => {
  it("saves and restores lines, active variants, and active step", () => {
    getState().setQuantity("cam-v4", "red", 2);
    getState().setVariant("cam-v4", "blue");
    getState().setStep(2);
    getState().save();

    expect(localStorage.getItem(STORAGE_KEY)).not.toBeNull();

    // Simulate changes after saving
    getState().setQuantity("cam-v4", "red", 0);
    getState().setVariant("cam-v4", "white");
    getState().setStep(0);

    // Restore the previously saved configuration
    getState().restore();

    expect(getState().lines).toContainEqual({
      productId: "cam-v4",
      variantId: "red",
      quantity: 2,
    });

    expect(getState().activeVariants["cam-v4"]).toBe("blue");
    expect(getState().activeStep).toBe(2);
  });

  it("falls back to the seeded bundle when saved JSON is malformed", () => {
    localStorage.setItem(STORAGE_KEY, "{not-json");

    getState().restore();

    expect(localStorage.getItem(STORAGE_KEY)).toBeNull();

    expect(getState().lines.some((line) => line.productId === "cam-v4")).toBe(
      true,
    );

    expect(getState().activeStep).toBe(0);
  });
});
