import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import RateTable from "@/components/RateTable";
import { SavingsRate, SortOptions } from "@/lib/types";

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
];

const defaultSort: SortOptions = { field: "interestRate", direction: "desc" };

describe("RateTable", () => {
  it("renders all rate rows", () => {
    render(
      <RateTable rates={mockRates} sort={defaultSort} onSortChange={jest.fn()} />
    );
    expect(screen.getByTestId("rate-row-1")).toBeInTheDocument();
    expect(screen.getByTestId("rate-row-2")).toBeInTheDocument();
  });

  it("displays bank names", () => {
    render(
      <RateTable rates={mockRates} sort={defaultSort} onSortChange={jest.fn()} />
    );
    expect(screen.getByText("Alpha Bank")).toBeInTheDocument();
    expect(screen.getByText("Beta Bank")).toBeInTheDocument();
  });

  it("displays formatted interest rates", () => {
    render(
      <RateTable rates={mockRates} sort={defaultSort} onSortChange={jest.fn()} />
    );
    expect(screen.getByText("3.50%")).toBeInTheDocument();
    expect(screen.getByText("2.10%")).toBeInTheDocument();
  });

  it("displays term labels correctly", () => {
    render(
      <RateTable rates={mockRates} sort={defaultSort} onSortChange={jest.fn()} />
    );
    expect(screen.getByText("1 Year")).toBeInTheDocument();
    expect(screen.getByText("Overnight")).toBeInTheDocument();
  });

  it("displays deposit type badges", () => {
    render(
      <RateTable rates={mockRates} sort={defaultSort} onSortChange={jest.fn()} />
    );
    expect(screen.getByText("Fixed")).toBeInTheDocument();
    expect(screen.getByText("Flexible")).toBeInTheDocument();
  });

  it("displays product names", () => {
    render(
      <RateTable rates={mockRates} sort={defaultSort} onSortChange={jest.fn()} />
    );
    expect(screen.getByText("Alpha Fixed")).toBeInTheDocument();
    expect(screen.getByText("Beta Flex")).toBeInTheDocument();
  });

  it("calls onSortChange when clicking a column header", async () => {
    const user = userEvent.setup();
    const onSortChange = jest.fn();

    render(
      <RateTable rates={mockRates} sort={defaultSort} onSortChange={onSortChange} />
    );

    await user.click(screen.getByText("Bank"));
    expect(onSortChange).toHaveBeenCalledWith({
      field: "bankName",
      direction: "desc",
    });
  });

  it("toggles sort direction when clicking the active sort column", async () => {
    const user = userEvent.setup();
    const onSortChange = jest.fn();

    render(
      <RateTable rates={mockRates} sort={defaultSort} onSortChange={onSortChange} />
    );

    // Interest Rate is already sorted desc, clicking should toggle to asc
    await user.click(screen.getByText(/Interest Rate/));
    expect(onSortChange).toHaveBeenCalledWith({
      field: "interestRate",
      direction: "asc",
    });
  });

  it("shows sort indicator on active column", () => {
    render(
      <RateTable rates={mockRates} sort={defaultSort} onSortChange={jest.fn()} />
    );
    expect(screen.getByText(/Interest Rate/)).toHaveTextContent("↓");
  });

  it("renders empty state when no rates provided", () => {
    render(
      <RateTable rates={[]} sort={defaultSort} onSortChange={jest.fn()} />
    );
    expect(screen.getByText(/No savings offers match/)).toBeInTheDocument();
  });

  it("has correct aria-sort attributes", () => {
    render(
      <RateTable rates={mockRates} sort={defaultSort} onSortChange={jest.fn()} />
    );
    const rateHeader = screen.getByText(/Interest Rate/);
    expect(rateHeader).toHaveAttribute("aria-sort", "descending");

    const bankHeader = screen.getByText("Bank");
    expect(bankHeader).toHaveAttribute("aria-sort", "none");
  });
});
