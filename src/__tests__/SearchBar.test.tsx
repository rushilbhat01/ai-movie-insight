import { render, screen, fireEvent } from "@testing-library/react";
import SearchBar from "@/components/SearchBar";

jest.mock("framer-motion", () => ({
  motion: {
    form: ({
      children,
      onSubmit,
      className,
    }: {
      children: React.ReactNode;
      onSubmit: (e: React.FormEvent) => void;
      className: string;
    }) => (
      <form onSubmit={onSubmit} className={className}>
        {children}
      </form>
    ),
    p: ({
      children,
      className,
    }: {
      children: React.ReactNode;
      className: string;
    }) => <p className={className}>{children}</p>,
    div: ({
      children,
      className,
    }: {
      children: React.ReactNode;
      className: string;
    }) => <div className={className}>{children}</div>,
  },
  AnimatePresence: ({ children }: { children: React.ReactNode }) => children,
}));

const PLACEHOLDER = /search by movie name/i;

describe("SearchBar", () => {
  it("renders input field and search button", () => {
    render(<SearchBar onSearch={jest.fn()} isLoading={false} />);

    expect(screen.getByPlaceholderText(PLACEHOLDER)).toBeInTheDocument();
    expect(screen.getByText("Search")).toBeInTheDocument();
  });

  it("shows validation error for empty input", () => {
    render(<SearchBar onSearch={jest.fn()} isLoading={false} />);

    const input = screen.getByPlaceholderText(PLACEHOLDER);
    fireEvent.submit(input.closest("form")!);

    expect(screen.getByText(/please enter/i)).toBeInTheDocument();
  });

  it("calls onSearch with a valid IMDb ID", () => {
    const mockOnSearch = jest.fn();
    render(<SearchBar onSearch={mockOnSearch} isLoading={false} />);

    const input = screen.getByPlaceholderText(PLACEHOLDER);
    fireEvent.change(input, { target: { value: "tt0133093" } });
    fireEvent.submit(input.closest("form")!);

    expect(mockOnSearch).toHaveBeenCalledWith("tt0133093");
  });

  it("disables input and button while loading", () => {
    render(<SearchBar onSearch={jest.fn()} isLoading={true} />);

    expect(screen.getByPlaceholderText(PLACEHOLDER)).toBeDisabled();
    expect(screen.getByRole("button")).toBeDisabled();
  });

  it("clears error when user types", () => {
    render(<SearchBar onSearch={jest.fn()} isLoading={false} />);

    const input = screen.getByPlaceholderText(PLACEHOLDER);
    fireEvent.submit(input.closest("form")!);
    expect(screen.getByText(/please enter/i)).toBeInTheDocument();

    fireEvent.change(input, { target: { value: "t" } });
    expect(screen.queryByText(/please enter/i)).not.toBeInTheDocument();
  });
});
