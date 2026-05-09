import { NextRequest, NextResponse } from "next/server";
import { savingsRates } from "@/lib/data";
import { filterRates, sortRates } from "@/lib/utils";
import { SortField, SortDirection, FilterOptions, SortOptions } from "@/lib/types";

const VALID_SORT_FIELDS: SortField[] = [
  "bankName",
  "interestRate",
  "minDeposit",
  "term",
  "country",
];

const VALID_SORT_DIRECTIONS: SortDirection[] = ["asc", "desc"];

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);

    // Parse filter parameters
    const filters: FilterOptions = {
      country: searchParams.get("country") || "",
      term: searchParams.get("term") || "",
      depositType: searchParams.get("depositType") || "",
      minRate: Number(searchParams.get("minRate")) || 0,
      searchQuery: searchParams.get("q") || "",
    };

    // Parse sort parameters with validation
    const sortField = searchParams.get("sortBy") as SortField;
    const sortDir = searchParams.get("sortDir") as SortDirection;

    const sort: SortOptions = {
      field: VALID_SORT_FIELDS.includes(sortField) ? sortField : "interestRate",
      direction: VALID_SORT_DIRECTIONS.includes(sortDir) ? sortDir : "desc",
    };

    // Parse pagination
    const page = Math.max(1, Number(searchParams.get("page")) || 1);
    const limit = Math.min(50, Math.max(1, Number(searchParams.get("limit")) || 10));

    // Apply filters and sorting
    const filtered = filterRates(savingsRates, filters);
    const sorted = sortRates(filtered, sort);

    // Apply pagination
    const startIndex = (page - 1) * limit;
    const paginated = sorted.slice(startIndex, startIndex + limit);

    return NextResponse.json({
      data: paginated,
      meta: {
        total: filtered.length,
        page,
        limit,
        totalPages: Math.ceil(filtered.length / limit),
        filters: {
          applied: Object.entries(filters).filter(
            ([, v]) => v !== "" && v !== 0
          ).length,
        },
        sort,
      },
    });
  } catch (error) {
    console.error("API error:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}
