"use client";

import { FilterOptions, TERM_LABELS, TermLength } from "@/lib/types";

interface FilterBarProps {
  filters: FilterOptions;
  countries: string[];
  onFilterChange: (filters: FilterOptions) => void;
  resultCount: number;
}

export default function FilterBar({
  filters,
  countries,
  onFilterChange,
  resultCount,
}: FilterBarProps) {
  const updateFilter = (key: keyof FilterOptions, value: string | number) => {
    onFilterChange({ ...filters, [key]: value });
  };

  const clearFilters = () => {
    onFilterChange({
      country: "",
      term: "",
      depositType: "",
      minRate: 0,
      searchQuery: "",
    });
  };

  const hasActiveFilters = Object.entries(filters).some(
    ([, v]) => v !== "" && v !== 0
  );

  return (
    <div className="filter-bar">
      <div className="filter-row">
        <input
          type="text"
          placeholder="Search banks or products..."
          value={filters.searchQuery}
          onChange={(e) => updateFilter("searchQuery", e.target.value)}
          className="search-input"
          aria-label="Search banks or products"
        />

        <select
          value={filters.country}
          onChange={(e) => updateFilter("country", e.target.value)}
          aria-label="Filter by country"
        >
          <option value="">All Countries</option>
          {countries.map((c) => (
            <option key={c} value={c}>
              {c}
            </option>
          ))}
        </select>

        <select
          value={filters.term}
          onChange={(e) => updateFilter("term", e.target.value)}
          aria-label="Filter by term"
        >
          <option value="">All Terms</option>
          {Object.entries(TERM_LABELS).map(([key, label]) => (
            <option key={key} value={key}>
              {label}
            </option>
          ))}
        </select>

        <select
          value={filters.depositType}
          onChange={(e) => updateFilter("depositType", e.target.value)}
          aria-label="Filter by deposit type"
        >
          <option value="">All Types</option>
          <option value="fixed">Fixed</option>
          <option value="flexible">Flexible</option>
        </select>

        <div className="min-rate-filter">
          <label htmlFor="minRate">Min Rate:</label>
          <input
            id="minRate"
            type="number"
            min="0"
            max="10"
            step="0.25"
            value={filters.minRate || ""}
            onChange={(e) =>
              updateFilter("minRate", Number(e.target.value) || 0)
            }
            placeholder="0%"
            className="rate-input"
          />
        </div>
      </div>

      <div className="filter-status">
        <span className="result-count">
          {resultCount} {resultCount === 1 ? "offer" : "offers"} found
        </span>
        {hasActiveFilters && (
          <button onClick={clearFilters} className="clear-btn">
            Clear filters
          </button>
        )}
      </div>
    </div>
  );
}
