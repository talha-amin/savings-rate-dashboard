import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import FilterBar from "@/components/FilterBar";
import { FilterOptions } from "@/lib/types";

const defaultFilters: FilterOptions = {
  country: "",
  term: "",
  depositType: "",
  minRate: 0,
  searchQuery: "",
};

const countries = ["France", "Germany", "Italy"];

describe("FilterBar", () => {
  it("renders search input", () => {
    render(
      <FilterBar
        filters={defaultFilters}
        countries={countries}
        onFilterChange={jest.fn()}
        resultCount={10}
      />
    );
    expect(screen.getByPlaceholderText(/Search banks/)).toBeInTheDocument();
  });

  it("renders country options", () => {
    render(
      <FilterBar
        filters={defaultFilters}
        countries={countries}
        onFilterChange={jest.fn()}
        resultCount={10}
      />
    );
    const select = screen.getByLabelText("Filter by country");
    expect(select).toBeInTheDocument();
    expect(screen.getByText("Germany")).toBeInTheDocument();
    expect(screen.getByText("France")).toBeInTheDocument();
  });

  it("displays result count", () => {
    render(
      <FilterBar
        filters={defaultFilters}
        countries={countries}
        onFilterChange={jest.fn()}
        resultCount={15}
      />
    );
    expect(screen.getByText("15 offers found")).toBeInTheDocument();
  });

  it("displays singular form for 1 result", () => {
    render(
      <FilterBar
        filters={defaultFilters}
        countries={countries}
        onFilterChange={jest.fn()}
        resultCount={1}
      />
    );
    expect(screen.getByText("1 offer found")).toBeInTheDocument();
  });

  it("calls onFilterChange when typing in search", async () => {
    const user = userEvent.setup();
    const onChange = jest.fn();

    render(
      <FilterBar
        filters={defaultFilters}
        countries={countries}
        onFilterChange={onChange}
        resultCount={10}
      />
    );

    await user.type(screen.getByPlaceholderText(/Search banks/), "Alpha");
    // Each keystroke triggers a change
    expect(onChange).toHaveBeenCalled();
    const lastCall = onChange.mock.calls[onChange.mock.calls.length - 1][0];
    expect(lastCall.searchQuery).toContain("a");
  });

  it("calls onFilterChange when selecting a country", async () => {
    const user = userEvent.setup();
    const onChange = jest.fn();

    render(
      <FilterBar
        filters={defaultFilters}
        countries={countries}
        onFilterChange={onChange}
        resultCount={10}
      />
    );

    await user.selectOptions(screen.getByLabelText("Filter by country"), "Germany");
    expect(onChange).toHaveBeenCalledWith(
      expect.objectContaining({ country: "Germany" })
    );
  });

  it("calls onFilterChange when selecting deposit type", async () => {
    const user = userEvent.setup();
    const onChange = jest.fn();

    render(
      <FilterBar
        filters={defaultFilters}
        countries={countries}
        onFilterChange={onChange}
        resultCount={10}
      />
    );

    await user.selectOptions(
      screen.getByLabelText("Filter by deposit type"),
      "fixed"
    );
    expect(onChange).toHaveBeenCalledWith(
      expect.objectContaining({ depositType: "fixed" })
    );
  });

  it("does not show clear button when no filters active", () => {
    render(
      <FilterBar
        filters={defaultFilters}
        countries={countries}
        onFilterChange={jest.fn()}
        resultCount={10}
      />
    );
    expect(screen.queryByText("Clear filters")).not.toBeInTheDocument();
  });

  it("shows clear button when filters are active", () => {
    const activeFilters = { ...defaultFilters, country: "Germany" };
    render(
      <FilterBar
        filters={activeFilters}
        countries={countries}
        onFilterChange={jest.fn()}
        resultCount={5}
      />
    );
    expect(screen.getByText("Clear filters")).toBeInTheDocument();
  });

  it("resets all filters when clear button clicked", async () => {
    const user = userEvent.setup();
    const onChange = jest.fn();
    const activeFilters = { ...defaultFilters, country: "Germany", minRate: 3.0 };

    render(
      <FilterBar
        filters={activeFilters}
        countries={countries}
        onFilterChange={onChange}
        resultCount={5}
      />
    );

    await user.click(screen.getByText("Clear filters"));
    expect(onChange).toHaveBeenCalledWith(defaultFilters);
  });
});
