import React, { useState } from "react";
import Button from "./Button";
import "../App.css";

export default function Calculator() {
  const [total, setTotal] = useState(0);
  const [input, setInput] = useState("");
  const [pending, setPending] = useState(null);
  const [initialized, setInitialized] = useState(false);

  const parseInputString = (str) => {
    if (str === "" || str === undefined || str === null) return NaN;

    let normalizedInput = String(str).trim();

    if (normalizedInput.includes(".") && normalizedInput.includes(",")) {
      normalizedInput = normalizedInput.replace(/\./g, "");
      normalizedInput = normalizedInput.replace(/,/g, ".");
    } else if (
      normalizedInput.includes(".") &&
      !normalizedInput.includes(",")
    ) {
      normalizedInput = normalizedInput.replace(/\./g, "");
    } else if (
      normalizedInput.includes(",") &&
      !normalizedInput.includes(".")
    ) {
      normalizedInput = normalizedInput.replace(/,/g, ".");
    }

    normalizedInput = normalizedInput.replace(/[^0-9.-]/g, "");
    const n = Number(normalizedInput);
    return Number.isFinite(n) ? n : NaN;
  };

  const parsedValue = () => parseInputString(input);

  const compute = (a, b, operator) => {
    switch (operator) {
      case "add":
        return a + b;
      case "subtract":
        return a - b;
      case "multiply":
        return a * b;
      case "divide":
        if (b === 0) return a;
        return a / b;
      default:
        return a;
    }
  };

  const applyOperation = (op) => {
    const value = parsedValue();

    if (Number.isNaN(value)) {
      if (initialized) setPending(op);
      return;
    }

    if (!initialized) {
      setTotal(value);
      setInitialized(true);
      setPending(op);
      setInput("");
      return;
    }

    if (pending) {
      const next = compute(total, value, pending);
      setTotal(next);
      setPending(op);
      setInput("");
      return;
    }

    const next = compute(total, value, op);
    setTotal(next);
    setPending(op);
    setInput("");
  };

  const applyEquals = () => {
    const value = parsedValue();

    if (Number.isNaN(value)) return;

    if (!initialized) {
      setTotal(value);
      setInitialized(true);
      setInput("");
      setPending(null);
      return;
    }

    if (pending) {
      const next = compute(total, value, pending);
      setTotal(next);
      setPending(null);
      setInput("");
      return;
    }

    setTotal(value);
    setInput("");
  };

  const handleResetInput = () => setInput("");
  const handleResetTotal = () => {
    setTotal(0);
    setPending(null);
    setInitialized(false);
  };

  const formatTotal = (value) => {
    if (Number.isNaN(value) || value === null || value === undefined)
      return String(value);

    try {
      return new Intl.NumberFormat("pt-BR", {
        maximumFractionDigits: 12,
      }).format(value);
    } catch (e) {
      return String(value);
    }
  };

  const formatInputDisplay = (raw) => {
    if (!raw && raw !== 0) return "";
    if (String(raw).trim() === "-") return "-";

    const n = parseInputString(raw);
    if (Number.isNaN(n)) return raw;

    try {
      return new Intl.NumberFormat("pt-BR", {
        maximumFractionDigits: 12,
      }).format(n);
    } catch (e) {
      return String(raw);
    }
  };

  return (
    <div className="calculator-root">
      <div className="total">{formatTotal(total)}</div>

      <div className="input-row">
        <input
          aria-label="calculator-input"
          className="calc-input"
          type="text"
          inputMode="numeric"
          value={formatInputDisplay(input)}
          onChange={(e) => {
            const val = e.target.value;
            const raw = val.replace(/[^0-9.,-]/g, "");
            setInput(raw);
          }}
          placeholder="Digite um número"
        />
      </div>
      <div className="buttons-row">
        <Button title="add" onClick={() => applyOperation("add")} />
        <Button title="subtract" onClick={() => applyOperation("subtract")} />
        <Button title="multiply" onClick={() => applyOperation("multiply")} />
        <Button title="divide" onClick={() => applyOperation("divide")} />
        <Button title="=" backgroundColor="#ffd06f" onClick={applyEquals} />
        <Button
          title="reset input"
          backgroundColor="#ff7058"
          onClick={handleResetInput}
        />
        <Button
          title="reset result"
          backgroundColor="#ff7058"
          onClick={handleResetTotal}
        />
      </div>
    </div>
  );
}
