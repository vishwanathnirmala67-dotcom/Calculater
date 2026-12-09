# Interactive Calculator Using React (Vite)

A modern calculator that behaves like a real physical calculator, built with
React, Vite, JavaScript (JSX) and plain CSS. No UI frameworks, no `eval()`.

## Requirements

- Node.js 18 or newer
- npm

## Setup and Run

```bash
npm install
npm run dev
```

Open the URL printed in the terminal (usually http://localhost:5173).

## Production Build

```bash
npm run build
npm run preview
```

The optimized files are written to the `dist/` folder.

## Project Structure

```
calculator-using-react/
├── index.html
├── package.json
├── vite.config.js
├── .gitignore
├── README.md
└── src/
    ├── main.jsx            # Mounts <App /> into index.html
    ├── index.css           # Global page styles
    ├── App.jsx             # State + all calculator actions + keyboard support
    ├── App.css             # Page layout and calculator card
    ├── utils/
    │   └── calculator.js   # Pure computeResult(numStr1, numStr2, op) helper
    └── components/
        ├── Display.jsx     # Two-line display (history + current value)
        ├── Display.css
        ├── Keypad.jsx      # 4-column button grid
        ├── Keypad.css
        ├── Button.jsx      # Reusable button (label, extraClass, onClick)
        └── Button.css
```

## Features

- Two-line display: history on top, current number/result below
- Overwrite after equals (45 + 5 = 50, then 2 shows 2)
- Continue with operator (50 + 10 = 60)
- Chained operations (45 + 5 + 5 computes intermediate results)
- Decimal support with only one decimal point per number
- C clears everything, DEL removes the last digit safely
- Division by zero shows "Cannot divide by 0" without crashing
- Negative numbers and negative results
- Keyboard support:
  - `0`–`9` numbers, `.` decimal
  - `+` `-` `*` `/` operators
  - `Enter` or `=` calculate
  - `Backspace` delete, `Escape` clear
- Responsive layout for mobile and desktop

## How the Logic Works

`App.jsx` keeps the calculator state with `useState`:

| State           | Meaning                                              |
| --------------- | ---------------------------------------------------- |
| `currentValue`  | Number shown on the big line                         |
| `previousValue` | Number stored before an operator was pressed         |
| `operator`      | Operator waiting to be applied                       |
| `history`       | Text on the small top line                           |
| `overwrite`     | Next digit replaces the display instead of appending |
| `isError`       | An invalid calculation happened                      |

`computeResult()` in `utils/calculator.js` uses a `switch` statement to run
the selected operation and returns an error message for division by zero or
invalid input.
