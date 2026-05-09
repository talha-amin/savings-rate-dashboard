import { filterRates, sortRates, getUniqueCountries, formatCurrency, formatRate } from "@/lib/utils";
import { SavingsRate, FilterOptions, SortOptions } from "@/lib/types";

const mockRates: SavingsRate[] = [
  {
    id: "1",
    bankName: "Alpha Bank",
    country: "Germany",
    productName: "Alpha Fixed",
    interestRate: 3.5,
    minDeposit: 5000,
    maxDeposit: 100000,
    term: "1_year",
    depositType: "fixed",
    depositInsurance: true,
    lastUpdated: "2025-05-01",
  },
  {
    id: "2",
    bankName: "Beta Bank",
    country: "France",
    productName: "Beta Flex",
    interestRate: 2.1,
    minDeposit: 0,
    maxDeposit: 50000,
    term: "overnight",
    depositType: "flexible",
    depositInsurance: true,
    lastUpdated: "2025-05-02",
  },
  {
    id: "3",
    bankName: "Gamma Bank",
    country: "Germany",
    productName: "Gamma Premium",
    interestRate: 4.0,
    minDeposit: 10000,
    maxDeposit: 200000,
    term: "2_years",
    depositType: "fixed",
    depositInsurance: true,
    lastUpdated: "2025-05-03",
  },
];

describe("filterRates", () => {
  const emptyFilters: FilterOptions = {
    country: "",
    term: "",
    depositType: "",
    minRate: 0,
    searchQuery: "",
  };

  it("returns all rates when no filters are applied", () => {
    const result = filterRates(mockRates, emptyFilters);
    expect(result).toHaveLength(3);
  });

  it("filters by country", () => {
    const result = filterRates(mockRates, { ...emptyFilters, country: "Germany" });
    expect(result).toHaveLength(2);
    expect(result.every((r) => r.country === "Germany")).toBe(true);
  });

  it("filters by term", () => {
    const result = filterRates(mockRates, { ...emptyFilters, term: "overnight" });
    expect(result).toHaveLength(1);
    expect(result[0].bankName).toBe("Beta Bank");
  });

  it("filters by deposit type", () => {
    const result = filterRates(mockRates, { ...emptyFilters, depositType: "fixed" });
    expect(result).toHaveLength(2);
    expect(result.every((r) => r.depositType === "fixed")).toBe(true);
  });

  it("filters by minimum rate", () => {
    const result = filterRates(mockRates, { ...emptyFilters, minRate: 3.0 });
    expect(result).toHaveLength(2);
    expect(result.every((r) => r.interestRate >= 3.0)).toBe(true);
  });

  it("filters by search query (case insensitive)", () => {
    const result = filterRates(mockRates, { ...emptyFilters, searchQuery: "alpha" });
    expect(result).toHaveLength(1);
    expect(result[0].bankName).toBe("Alpha Bank");
  });

  it("searches across bank name, product name, and country", () => {
    const result = filterRates(mockRates, { ...emptyFilters, searchQuery: "france" });
    expect(result).toHaveLength(1);
    expect(result[0].country).toBe("France");
  });

  it("combines multiple filters", () => {
    const result = filterRates(mockRates, {
      country: "Germany",
      term: "",
      depositType: "fixed",
      minRate: 3.8,
      searchQuery: "",
    });
    expect(result).toHaveLength(1);
    expect(result[0].bankName).toBe("Gamma Bank");
  });

  it("returns empty array when no rates match", () => {
    const result = filterRates(mockRates, { ...emptyFilters, country: "Japan" });
    expect(result).toHaveLength(0);
  });
});

describe("sortRates", () => {
  it("sorts by interest rate descending", () => {
    const sort: SortOptions = { field: "interestRate", direction: "desc" };
    const result = sortRates(mockRates, sort);
    expect(result[0].interestRate).toBe(4.0);
    expect(result[2].interestRate).toBe(2.1);
  });

  it("sorts by interest rate ascending", () => {
    const sort: SortOptions = { field: "interestRate", direction: "asc" };
    const result = sortRates(mockRates, sort);
    expect(result[0].interestRate).toBe(2.1);
    expect(result[2].interestRate).toBe(4.0);
  });

  it("sorts by bank name alphabetically", () => {
    const sort: SortOptions = { field: "bankName", direction: "asc" };
    const result = sortRates(mockRates, sort);
    expect(result[0].bankName).toBe("Alpha Bank");
    expect(result[2].bankName).toBe("Gamma Bank");
  });

  it("sorts by term using term order", () => {
    const sort: SortOptions = { field: "term", direction: "asc" };
    const result = sortRates(mockRates, sort);
    expect(result[0].term).toBe("overnight");
    expect(result[1].term).toBe("1_year");
    expect(result[2].term).toBe("2_years");
  });

  it("does not mutate the original array", () => {
    const original = [...mockRates];
    sortRates(mockRates, { field: "interestRate", direction: "asc" });
    expect(mockRates).toEqual(original);
  });
});

describe("getUniqueCountries", () => {
  it("returns unique sorted countries", () => {
    const result = getUniqueCountries(mockRates);
    expect(result).toEqual(["France", "Germany"]);
  });

  it("returns empty array for empty input", () => {
    expect(getUniqueCountries([])).toEqual([]);
  });
});

describe("formatCurrency", () => {
  it("formats numbers as EUR currency", () => {
    const result = formatCurrency(5000);
    expect(result).toContain("5,000");
  });

  it("formats zero", () => {
    const result = formatCurrency(0);
    expect(result).toContain("0");
  });
});

describe("formatRate", () => {
  it("formats rate with two decimal places", () => {
    expect(formatRate(3.5)).toBe("3.50%");
  });

  it("formats whole number rate", () => {
    expect(formatRate(4)).toBe("4.00%");
  });

  it("formats rate with many decimals", () => {
    expect(formatRate(3.456)).toBe("3.46%");
  });
});
