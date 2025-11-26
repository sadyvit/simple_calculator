# 🧮 Calculadora em React — Implementação com Estado Encadeado

Uma calculadora minimalista construída em **React**, focada na implementação de **estado derivado**, **operações encadeadas** e **normalização de entrada numérica**.

---

## ⚙️ Características principais

- Entrada única para números (inteiros, decimais e negativos).
- Estados internos:
  - `total` — acumulador principal
  - `input` — valor digitado (raw)
  - `pending` — operador pendente
  - `initialized` — indica se o total já foi definido
- Comportamento semelhante a calculadoras físicas:
  - Primeiro operador semeia o total
  - Encadeamento de operadores
  - `=` aplica e limpa o operador pendente
- Formatação numérica via `Intl.NumberFormat('pt-BR')`.
- Tratamento para divisão por zero (operação ignorada).

---

## 🧠 Lógica das operações

### `applyOperation(op)`

- Normaliza e converte o input.
- Caso seja a primeira operação, define o `total`.
- Se existe operador pendente, aplica `compute(total, input, pending)`.
- Registra o novo operador pendente.

### `applyEquals()`

- Aplica o operador pendente, se houver.
- Caso contrário, define o total baseado no input atual.

### `compute(a, b, op)`

Implementa as quatro operações e desvia divisão por zero.

---

## 🧪 Testes

Arquivo: `src/components/Calculator.test.js`

Os testes cobrem:

- Operações básicas
- Encadeamento
- Reset do input/resultado
- Divisão por zero
- Botão "="
- Formatação de números grandes

---

## ▶️ Como executar

```bash
npm install
npm start
npm test -- --watchAll=false


## 📁 Estrutura principal

src/
  components/
    Calculator.jsx
    Calculator.test.js
    Button.jsx
  App.js
  App.css
```
