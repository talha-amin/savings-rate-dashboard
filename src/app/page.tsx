"use client";

import { useState, useEffect, useCallback } from "react";
import FilterBar from "@/components/FilterBar";
import RateTable from "@/components/RateTable";
import { SavingsRate, FilterOptions, SortOptions } from "@/lib/types";
import { getUniqueCountries } from "@/lib/utils";
import { savingsRates } from "@/lib/data";

const DEFAULT_FILTERS: FilterOptions = {
  country: "",
  term: "",
  depositType: "",
  minRate: 0,
  searchQuery: "",
};

const DEFAULT_SORT: SortOptions = {
  field: "interestRate",
  direction: "desc",
};

export default function Home() {
  const [rates, setRates] = useState<SavingsRate[]>([]);
  const [total, setTotal] = useState(0);
  const [filters, setFilters] = useState<FilterOptions>(DEFAULT_FILTERS);
  const [sort, setSort] = useState<SortOptions>(DEFAULT_SORT);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const countries = getUniqueCountries(savingsRates);

  const fetchRates = useCallback(async () => {
    setLoading(true);
    setError(null);

    try {
      const params = new URLSearchParams();
      if (filters.country) params.set("country", filters.country);
      if (filters.term) params.set("term", filters.term);
      if (filters.depositType) params.set("depositType", filters.depositType);
      if (filters.minRate) params.set("minRate", String(filters.minRate));
      if (filters.searchQuery) params.set("q", filters.searchQuery);
      params.set("sortBy", sort.field);
      params.set("sortDir", sort.direction);
      params.set("limit", "50");

      const response = await fetch(`/api/rates?${params.toString()}`);

      if (!response.ok) {
        throw new Error(`API error: ${response.status}`);
      }

      const result = await response.json();
      setRates(result.data);
      setTotal(result.meta.total);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to fetch rates");
      setRates([]);
    } finally {
      setLoading(false);
    }
  }, [filters, sort]);

  useEffect(() => {
    fetchRates();
  }, [fetchRates]);

  return (
    <main className="container">
      <header className="header">
        <h1>Savings Rate Comparison</h1>
        <p className="subtitle">
          Compare deposit rates from banks across Europe.
          Find the best savings offers for your money.
        </p>
      </header>

      <FilterBar
        filters={filters}
        countries={countries}
        onFilterChange={setFilters}
        resultCount={total}
      />

      {error && (
        <div className="error-banner" role="alert">
          <p>Something went wrong: {error}</p>
          <button onClick={fetchRates}>Retry</button>
        </div>
      )}

      {loading ? (
        <div className="loading" role="status" aria-label="Loading rates">
          <p>Loading rates...</p>
        </div>
      ) : (
        <RateTable rates={rates} sort={sort} onSortChange={setSort} />
      )}

      <footer className="footer">
        <p>
          Rates are for illustration purposes only. All deposits are covered by
          EU deposit insurance up to €100,000 per bank per depositor.
        </p>
      </footer>
    </main>
  );
}
