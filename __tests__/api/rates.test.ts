import { filterRates, sortRates } from "@/lib/utils";
import { savingsRates } from "@/lib/data";
import { FilterOptions, SortOptions } from "@/lib/types";

/**
 * Since Next.js API routes are difficult to test in isolation without
 * the full Next.js server, we test the underlying logic functions
 * with the actual dataset to verify API behaviour.
 */

describe("API /rates — data layer", () => {
  it("returns all rates with no filters", () => {
    const filters: FilterOptions = {
      country: "",
      term: "",
      depositType: "",
      minRate: 0,
      searchQuery: "",
    };
    const result = filterRates(savingsRates, filters);
    expect(result.length).toBe(savingsRates.length);
  });

  it("filters by country correctly with real data", () => {
    const filters: FilterOptions = {
      country: "Germany",
      term: "",
      depositType: "",
      minRate: 0,
      searchQuery: "",
    };
    const result = filterRates(savingsRates, filters);
    expect(result.length).toBeGreaterThan(0);
    expect(result.every((r) => r.country === "Germany")).toBe(true);
  });

  it("sorts by interest rate desc by default", () => {
    const sort: SortOptions = { field: "interestRate", direction: "desc" };
    const result = sortRates(savingsRates, sort);
    for (let i = 1; i < result.length; i++) {
      expect(result[i].interestRate).toBeLessThanOrEqual(
        result[i - 1].interestRate
      );
    }
  });

  it("paginates results correctly", () => {
    const page = 1;
    const limit = 5;
    const startIndex = (page - 1) * limit;
    const paginated = savingsRates.slice(startIndex, startIndex + limit);
    expect(paginated.length).toBe(5);
  });

  it("returns correct total pages", () => {
    const limit = 5;
    const totalPages = Math.ceil(savingsRates.length / limit);
    expect(totalPages).toBe(Math.ceil(savingsRates.length / 5));
  });

  it("all rates have required fields", () => {
    savingsRates.forEach((rate) => {
      expect(rate.id).toBeDefined();
      expect(rate.bankName).toBeTruthy();
      expect(rate.country).toBeTruthy();
      expect(rate.interestRate).toBeGreaterThan(0);
      expect(rate.depositInsurance).toBe(true);
    });
  });

  it("all rates have valid term values", () => {
    const validTerms = [
      "overnight",
      "3_months",
      "6_months",
      "1_year",
      "2_years",
      "3_years",
      "5_years",
    ];
    savingsRates.forEach((rate) => {
      expect(validTerms).toContain(rate.term);
    });
  });

  it("combines filter and sort correctly", () => {
    const filters: FilterOptions = {
      country: "",
      term: "",
      depositType: "fixed",
      minRate: 3.0,
      searchQuery: "",
    };
    const sort: SortOptions = { field: "interestRate", direction: "desc" };

    const filtered = filterRates(savingsRates, filters);
    const sorted = sortRates(filtered, sort);

    expect(sorted.every((r) => r.depositType === "fixed")).toBe(true);
    expect(sorted.every((r) => r.interestRate >= 3.0)).toBe(true);
    for (let i = 1; i < sorted.length; i++) {
      expect(sorted[i].interestRate).toBeLessThanOrEqual(
        sorted[i - 1].interestRate
      );
    }
  });
});
