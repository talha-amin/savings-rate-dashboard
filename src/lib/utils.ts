import {
  SavingsRate,
  FilterOptions,
  SortOptions,
  TERM_ORDER,
  TermLength,
} from "./types";

export function filterRates(
  rates: SavingsRate[],
  filters: FilterOptions
): SavingsRate[] {
  return rates.filter((rate) => {
    if (filters.country && rate.country !== filters.country) return false;
    if (filters.term && rate.term !== filters.term) return false;
    if (filters.depositType && rate.depositType !== filters.depositType)
      return false;
    if (filters.minRate && rate.interestRate < filters.minRate) return false;
    if (filters.searchQuery) {
      const query = filters.searchQuery.toLowerCase();
      const searchable =
        `${rate.bankName} ${rate.productName} ${rate.country}`.toLowerCase();
      if (!searchable.includes(query)) return false;
    }
    return true;
  });
}

export function sortRates(
  rates: SavingsRate[],
  sort: SortOptions
): SavingsRate[] {
  const sorted = [...rates];
  const multiplier = sort.direction === "asc" ? 1 : -1;

  sorted.sort((a, b) => {
    if (sort.field === "term") {
      return (
        (TERM_ORDER[a.term as TermLength] -
          TERM_ORDER[b.term as TermLength]) *
        multiplier
      );
    }

    const valA = a[sort.field];
    const valB = b[sort.field];

    if (typeof valA === "number" && typeof valB === "number") {
      return (valA - valB) * multiplier;
    }

    return String(valA).localeCompare(String(valB)) * multiplier;
  });

  return sorted;
}

export function getUniqueCountries(rates: SavingsRate[]): string[] {
  return [...new Set(rates.map((r) => r.country))].sort();
}

export function formatCurrency(amount: number): string {
  return new Intl.NumberFormat("en-EU", {
    style: "currency",
    currency: "EUR",
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(amount);
}

export function formatRate(rate: number): string {
  return `${rate.toFixed(2)}%`;
}
