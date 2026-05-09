export interface SavingsRate {
  id: string;
  bankName: string;
  country: string;
  productName: string;
  interestRate: number;
  minDeposit: number;
  maxDeposit: number;
  term: TermLength;
  depositType: DepositType;
  depositInsurance: boolean;
  lastUpdated: string;
}

export type TermLength =
  | "overnight"
  | "3_months"
  | "6_months"
  | "1_year"
  | "2_years"
  | "3_years"
  | "5_years";

export type DepositType = "fixed" | "flexible";

export type SortField = keyof Pick<
  SavingsRate,
  "bankName" | "interestRate" | "minDeposit" | "term" | "country"
>;

export type SortDirection = "asc" | "desc";

export interface FilterOptions {
  country: string;
  term: string;
  depositType: string;
  minRate: number;
  searchQuery: string;
}

export interface SortOptions {
  field: SortField;
  direction: SortDirection;
}

export const TERM_LABELS: Record<TermLength, string> = {
  overnight: "Overnight",
  "3_months": "3 Months",
  "6_months": "6 Months",
  "1_year": "1 Year",
  "2_years": "2 Years",
  "3_years": "3 Years",
  "5_years": "5 Years",
};

export const TERM_ORDER: Record<TermLength, number> = {
  overnight: 0,
  "3_months": 1,
  "6_months": 2,
  "1_year": 3,
  "2_years": 4,
  "3_years": 5,
  "5_years": 6,
};
