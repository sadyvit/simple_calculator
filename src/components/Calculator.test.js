import React from "react";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import Calculator from "./Calculator";

describe("Calculator", () => {
  test("renders initial total and input", () => {
    render(<Calculator />);
    expect(screen.getByText("0")).toBeInTheDocument();
    expect(screen.getByLabelText("calculator-input")).toBeInTheDocument();
  });

  test("add updates total", async () => {
    render(<Calculator />);
    const input = screen.getByLabelText("calculator-input");
    const addBtn = screen.getByRole("button", { name: /add/i });

    await userEvent.clear(input);
    await userEvent.type(input, "4");
    await userEvent.click(addBtn);

    expect(screen.getByText("4")).toBeInTheDocument();
  });

  test("multiply uses current total", async () => {
    render(<Calculator />);
    const input = screen.getByLabelText("calculator-input");
    const addBtn = screen.getByRole("button", { name: /add/i });
    const multiplyBtn = screen.getByRole("button", { name: /multiply/i });

    await userEvent.clear(input);
    await userEvent.type(input, "3");
    await userEvent.click(addBtn);

    await userEvent.clear(input);
    await userEvent.type(input, "5");
    await userEvent.click(multiplyBtn);

    expect(screen.getByText("8")).toBeInTheDocument();
  });

  test("operation seeds total when first used (calculator behavior)", async () => {
    render(<Calculator />);
    const input = screen.getByLabelText("calculator-input");
    const multiplyBtn = screen.getByRole("button", { name: /multiply/i });

    await userEvent.clear(input);
    await userEvent.type(input, "3");
    await userEvent.click(multiplyBtn);

    expect(screen.getByText("3")).toBeInTheDocument();

    expect(input).toHaveValue("");
  });

  test("can chain operations like a basic calculator", async () => {
    render(<Calculator />);
    const input = screen.getByLabelText("calculator-input");
    const multiplyBtn = screen.getByRole("button", { name: /multiply/i });

    await userEvent.clear(input);
    await userEvent.type(input, "3");
    await userEvent.click(multiplyBtn);

    await userEvent.clear(input);
    await userEvent.type(input, "5");
    await userEvent.click(multiplyBtn);

    expect(screen.getByText("15")).toBeInTheDocument();
  });

  test("reset input clears the typed value", async () => {
    render(<Calculator />);
    const input = screen.getByLabelText("calculator-input");
    const resetInput = screen.getByRole("button", { name: /reset input/i });

    await userEvent.clear(input);
    await userEvent.type(input, "99");
    expect(input).toHaveValue("99");

    await userEvent.click(resetInput);

    expect(input).toHaveValue("");
  });

  test("reset result sets total back to 0", async () => {
    render(<Calculator />);
    const input = screen.getByLabelText("calculator-input");
    const addBtn = screen.getByRole("button", { name: /add/i });
    const resetResult = screen.getByRole("button", { name: /reset result/i });

    await userEvent.clear(input);
    await userEvent.type(input, "7");
    await userEvent.click(addBtn);
    expect(screen.getByText("7")).toBeInTheDocument();

    await userEvent.click(resetResult);
    expect(screen.getByText("0")).toBeInTheDocument();
  });

  test("division by zero is ignored", async () => {
    render(<Calculator />);
    const input = screen.getByLabelText("calculator-input");
    const addBtn = screen.getByRole("button", { name: /add/i });
    const divideBtn = screen.getByRole("button", { name: /divide/i });

    await userEvent.clear(input);
    await userEvent.type(input, "9");
    await userEvent.click(addBtn);

    await userEvent.clear(input);
    await userEvent.type(input, "0");
    await userEvent.click(divideBtn);

    expect(screen.getByText("9")).toBeInTheDocument();
  });

  test("equals applies pending operator and clears it", async () => {
    render(<Calculator />);
    const input = screen.getByLabelText("calculator-input");
    const multiplyBtn = screen.getByRole("button", { name: /multiply/i });
    const equalsBtn = screen.getByRole("button", { name: "=" });

    await userEvent.clear(input);
    await userEvent.type(input, "3");
    await userEvent.click(multiplyBtn);

    await userEvent.clear(input);
    await userEvent.type(input, "5");
    await userEvent.click(equalsBtn);

    expect(screen.getByText("15")).toBeInTheDocument();

    await userEvent.clear(input);
    await userEvent.type(input, "7");
    await userEvent.click(equalsBtn);
    expect(screen.getByText("7")).toBeInTheDocument();
  });

  test("large numbers display with dot as thousands separator", async () => {
    render(<Calculator />);
    const input = screen.getByLabelText("calculator-input");
    const addBtn = screen.getByRole("button", { name: /add/i });

    await userEvent.clear(input);
    await userEvent.type(input, "300000");
    await userEvent.click(addBtn);

    expect(screen.getByText("300.000")).toBeInTheDocument();
  });
});
