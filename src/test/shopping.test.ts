import { describe, expect, it } from "vitest";
import { initialProducts, initialCoupons } from "@/data/products";
import { calculateTotals, clampQuantity, filterProducts, isDeliverable } from "@/services/shop";
describe("JewelFlow shopping rules", () => {
  it("updates cart totals from item quantities", () => {
    expect(calculateTotals([{ id: "1", quantity: 2 }], initialProducts).subtotal).toBe(1798);
  });
  it("offers complimentary shipping at ₹1499", () => {
    expect(calculateTotals([{ id: "1", quantity: 2 }], initialProducts).delivery).toBe(0);
    expect(calculateTotals([{ id: "1", quantity: 1 }], initialProducts).delivery).toBe(79);
  });
  it("applies the WELCOME10 ten percent promotion", () => {
    expect(
      calculateTotals([{ id: "1", quantity: 1 }], initialProducts, initialCoupons[0]).discount,
    ).toBe(90);
  });
  it("never discounts beyond the subtotal", () => {
    expect(
      calculateTotals([{ id: "1", quantity: 1 }], initialProducts, {
        code: "TREAT",
        type: "fixed",
        value: 2000,
        active: true,
        expiry: "2099-01-01",
      }).discount,
    ).toBe(899);
  });
  it("does not apply inactive or expired coupons", () => {
    expect(
      calculateTotals([{ id: "1", quantity: 1 }], initialProducts, {
        code: "OLD",
        type: "percent",
        value: 10,
        active: true,
        expiry: "2000-01-01",
      }).discount,
    ).toBe(0);
    expect(
      calculateTotals([{ id: "1", quantity: 1 }], initialProducts, {
        code: "OFF",
        type: "percent",
        value: 10,
        active: false,
        expiry: "2099-01-01",
      }).discount,
    ).toBe(0);
  });
  it("filters category search price and availability together", () => {
    const list = filterProducts(initialProducts, {
      category: "Earrings",
      q: "pearl",
      max: 900,
      available: true,
    });
    expect(list.map((p) => p.id)).toEqual(["1", "4"]);
  });
  it("sorts prices from low to high", () => {
    const list = filterProducts(initialProducts, { sort: "low" });
    expect(list[0]?.price).toBe(449);
    expect(list.at(-1)?.price).toBe(3299);
  });
  it("excludes deactivated products", () => {
    expect(
      filterProducts(
        initialProducts.map((p) => ({ ...p, active: false })),
        {},
      ),
    ).toHaveLength(0);
  });
  it("checks a six-digit Indian demo PIN code", () => {
    expect(isDeliverable("400050")).toBe(true);
    expect(isDeliverable("000050")).toBe(false);
    expect(isDeliverable("40005")).toBe(false);
  });
  it("constrains cart quantities to available stock", () => {
    expect(clampQuantity(8, 4)).toBe(4);
    expect(clampQuantity(-2, 4)).toBe(0);
    expect(clampQuantity(2, 0)).toBe(0);
  });
});
