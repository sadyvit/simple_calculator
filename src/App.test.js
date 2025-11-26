import { render, screen } from "@testing-library/react";
import App from "./App";

test("renders calculator title and input", () => {
  render(<App />);
  expect(screen.getByText(/simplest working calculator/i)).toBeInTheDocument();
  expect(screen.getByLabelText("calculator-input")).toBeInTheDocument();
});
