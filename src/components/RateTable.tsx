"use client";

import { SavingsRate, SortField, SortOptions, TERM_LABELS } from "@/lib/types";
import { formatCurrency, formatRate } from "@/lib/utils";

interface RateTableProps {
  rates: SavingsRate[];
  sort: SortOptions;
  onSortChange: (sort: SortOptions) => void;
}

interface ColumnDef {
  key: SortField;
  label: string;
}

const COLUMNS: ColumnDef[] = [
  { key: "bankName", label: "Bank" },
  { key: "country", label: "Country" },
  { key: "interestRate", label: "Interest Rate" },
  { key: "term", label: "Term" },
  { key: "minDeposit", label: "Min Deposit" },
];

export default function RateTable({
  rates,
  sort,
  onSortChange,
}: RateTableProps) {
  const handleSort = (field: SortField) => {
    const direction =
      sort.field === field && sort.direction === "desc" ? "asc" : "desc";
    onSortChange({ field, direction });
  };

  const getSortIndicator = (field: SortField): string => {
    if (sort.field !== field) return "";
    return sort.direction === "asc" ? " ↑" : " ↓";
  };

  if (rates.length === 0) {
    return (
      <div className="empty-state" role="status">
        <p>No savings offers match your filters.</p>
        <p>Try adjusting your search criteria.</p>
      </div>
    );
  }

  return (
    <div className="table-container">
      <table className="rate-table" role="table">
        <thead>
          <tr>
            {COLUMNS.map((col) => (
              <th
                key={col.key}
                onClick={() => handleSort(col.key)}
                className="sortable-header"
                role="columnheader"
                aria-sort={
                  sort.field === col.key
                    ? sort.direction === "asc"
                      ? "ascending"
                      : "descending"
                    : "none"
                }
              >
                {col.label}
                {getSortIndicator(col.key)}
              </th>
            ))}
            <th>Type</th>
            <th>Product</th>
          </tr>
        </thead>
        <tbody>
          {rates.map((rate) => (
            <tr key={rate.id} data-testid={`rate-row-${rate.id}`}>
              <td className="bank-name">{rate.bankName}</td>
              <td>{rate.country}</td>
              <td className="rate-value">{formatRate(rate.interestRate)}</td>
              <td>{TERM_LABELS[rate.term]}</td>
              <td>{formatCurrency(rate.minDeposit)}</td>
              <td>
                <span
                  className={`deposit-badge ${rate.depositType}`}
                >
                  {rate.depositType === "fixed" ? "Fixed" : "Flexible"}
                </span>
              </td>
              <td className="product-name">{rate.productName}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
