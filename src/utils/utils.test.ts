import { describe, expect, it } from "vitest";
import { listingsPath, parseFilters } from "./filters";
import { formatPrice, paybackMonths } from "./format";
import { validateInquiry, validateListing } from "./validation";

describe("format", () => {
  it("groups thousands and adds the tenge sign", () => {
    expect(formatPrice(14500000).replace(/\s/g, " ")).toBe("14 500 000 ₸");
    expect(formatPrice(950)).toMatch(/^950\s₸$/);
  });

  it("rounds payback up to whole months and has none without profit", () => {
    expect(paybackMonths(1000, 300)).toBe(4);
    expect(paybackMonths(1000, 0)).toBeNull();
  });
});

describe("filters", () => {
  it("builds an API request from the chosen filters", () => {
    const path = listingsPath({ search: " кофе ", type: "business", category: "", sort: "priceAsc" });
    const params = new URLSearchParams(path.split("?")[1]);
    expect(Object.fromEntries(params)).toEqual({ q: "кофе", type: "business", _sort: "price", _order: "asc" });
  });

  it("drops unknown values from the address", () => {
    expect(parseFilters(new URLSearchParams("type=castle&category=food&sort=random"))).toEqual({
      search: "",
      type: "",
      category: "food",
      sort: "newest",
    });
  });
});

describe("validation", () => {
  it("names every wrong field of an inquiry", () => {
    expect(validateInquiry({ name: "А", email: "a@b", message: "коротко" })).toEqual({
      name: "errorName",
      email: "errorEmail",
      message: "errorMessage",
    });
    expect(validateInquiry({ name: "Алия", email: "a@b.kz", message: "Хочу узнать подробности" })).toEqual({});
  });

  it("checks numbers of a listing and lets profit be empty", () => {
    const values = {
      title: "Кофейня",
      type: "business",
      category: "food",
      city: "almaty",
      price: "0",
      monthlyProfit: "",
      foundedYear: "2030",
      description: "Описание длиннее тридцати символов для проверки",
    };
    expect(validateListing(values, 2026)).toEqual({ price: "errorPrice", foundedYear: "errorYear" });
  });
});
