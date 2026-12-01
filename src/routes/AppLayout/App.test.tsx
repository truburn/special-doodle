import { render, screen } from "@testing-library/react";
import AppLayout from "./AppLayout";

describe("AppLayout", () => {
  test("renders header", () => {
    render(<AppLayout />);
    const headerElement = screen.getByRole("banner");
    expect(headerElement).toBeInTheDocument();
  });

  test("renders navigation", () => {
    render(<AppLayout />);
    const navElement = screen.getByRole("navigation");
    expect(navElement).toBeInTheDocument();
  });

  test("renders main content area", () => {
    render(<AppLayout />);
    const mainElement = screen.getByRole("main");
    expect(mainElement).toBeInTheDocument();
  });

  test("renders footer", () => {
    render(<AppLayout />);
    const footerElement = screen.getByRole("contentinfo");
    expect(footerElement).toBeInTheDocument();
  });
});
