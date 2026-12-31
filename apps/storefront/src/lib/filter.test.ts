import { describe, expect, it } from "vitest";
import { products } from "./catalog";
import { applyFilters, parseFilters } from "./filter";

const run = (query: Record<string, string | string[]>) =>
  applyFilters(products, parseFilters(query));

describe("catalogue filtering", () => {
  it("matches Arabic spellings of a Persian query", () => {
    expect(run({ q: "كريستال" }).map((p) => p.slug)).toEqual(["crystal-drop-earrings"]);
  });
  it("filters by several categories", () => {
    const found = run({ category: ["ring", "watch"] });
    expect(found.length).toBe(3);
  });
  it("reads Toman bounds typed with Persian digits and separators", () => {
    const found = run({ max: "۴۰۰٬۰۰۰" });
    expect(found.map((p) => p.slug)).toEqual(["hair-claw"]);
  });
  it("sorts by price and ignores unknown sort keys", () => {
    expect(run({ sort: "price-asc" })[0]?.slug).toBe("hair-claw");
    expect(parseFilters({ sort: "toString" }).sort).toBe("newest");
  });
  it("hides sold-out products on request", () => {
    expect(run({ available: "1" }).length).toBe(products.length - 1);
  });
  it("applies the demo bestseller ranking within the selected category", () => {
    expect(run({ sort: "popular", category: "earrings" })[0]?.slug).toBe("pearl-earrings");
  });
  it("normalizes repeated or unknown filter values", () => {
    expect(parseFilters({ category: ["ring", "ring", "unknown"], group: "none" })).toMatchObject({
      categories: ["ring"],
      group: undefined,
    });
  });
});
