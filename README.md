# Savings Rate Comparison Dashboard

A Next.js + TypeScript application for comparing savings deposit rates from European banks. Features sortable/filterable data tables, a REST API backend, and comprehensive test coverage with Jest + React Testing Library.

Built as a portfolio project to demonstrate full-stack TypeScript development with emphasis on testing, clean architecture, and responsive design.

## Features

- **REST API** with filtering, sorting, and pagination (`/api/rates`)
- **Sortable columns** — click any header to sort ascending/descending
- **Multi-filter system** — country, term, deposit type, minimum rate, and text search
- **Responsive design** — works on desktop and mobile
- **Comprehensive tests** — 30+ tests covering utilities, components, and API logic

## Tech Stack

- **Next.js 14** (App Router)
- **TypeScript** (strict mode)
- **Jest** + **React Testing Library**
- **CSS** (no framework — clean, readable styles)

## Getting Started

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Open http://localhost:3000
```

## Running Tests

```bash
# Run all tests
npm test

# Run tests in watch mode
npm run test:watch

# Run tests with coverage report
npm run test:coverage
```

## API

### `GET /api/rates`

Returns paginated, filtered, and sorted savings rates.

**Query Parameters:**

| Parameter     | Type   | Description                        |
|---------------|--------|------------------------------------|
| `country`     | string | Filter by country name             |
| `term`        | string | Filter by term (e.g., `1_year`)    |
| `depositType` | string | `fixed` or `flexible`              |
| `minRate`     | number | Minimum interest rate              |
| `q`           | string | Search bank/product/country names  |
| `sortBy`      | string | Sort field (default: `interestRate`)|
| `sortDir`     | string | `asc` or `desc` (default: `desc`)  |
| `page`        | number | Page number (default: `1`)         |
| `limit`       | number | Results per page (default: `10`, max: `50`) |

**Example:**
```
GET /api/rates?country=Germany&sortBy=interestRate&sortDir=desc&limit=5
```

**Response:**
```json
{
  "data": [...],
  "meta": {
    "total": 2,
    "page": 1,
    "limit": 5,
    "totalPages": 1,
    "filters": { "applied": 1 },
    "sort": { "field": "interestRate", "direction": "desc" }
  }
}
```

## Project Structure

```
├── src/
│   ├── app/
│   │   ├── api/rates/route.ts    # REST API endpoint
│   │   ├── page.tsx              # Main page component
│   │   ├── layout.tsx            # Root layout
│   │   └── globals.css           # Styles
│   ├── components/
│   │   ├── FilterBar.tsx         # Filter controls
│   │   └── RateTable.tsx         # Sortable data table
│   └── lib/
│       ├── types.ts              # TypeScript type definitions
│       ├── data.ts               # Mock bank rate data
│       └── utils.ts              # Filter, sort, format utilities
├── __tests__/
│   ├── api/rates.test.ts         # API data layer tests
│   ├── components/
│   │   ├── FilterBar.test.tsx    # FilterBar component tests
│   │   └── RateTable.test.tsx    # RateTable component tests
│   └── lib/utils.test.ts        # Utility function unit tests
├── jest.config.ts
├── jest.setup.ts
├── tsconfig.json
└── package.json
```

## Test Coverage

| Area | Tests | What's covered |
|------|-------|----------------|
| Utilities | 14 | Filtering logic, sorting (numeric, string, term order), formatting, edge cases |
| RateTable | 10 | Rendering, sort interactions, empty state, accessibility attributes |
| FilterBar | 9 | User interactions, filter changes, clear button visibility, result count |
| API layer | 8 | Data integrity, filter+sort combination, pagination, field validation |

## License

MIT
