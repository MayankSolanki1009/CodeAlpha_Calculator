# 🧮 Calculator

A modern, responsive calculator built using **HTML, CSS, and Vanilla JavaScript**. Designed with a clean interface, light and dark themes, and an expression evaluator that handles multiple operations while respecting mathematical operator precedence.

## ✨ Features

- **Basic Arithmetic:** Addition, subtraction, multiplication, and division.
- **Remainder Operation:** Supports modulo (`%`) calculations.
- **Decimal Calculations:** Handles decimal numbers and floating-point expressions.
- **Expression Evaluation:** Evaluates multiple operations in a single expression.
- **Operator Precedence:** Follows mathematical precedence rules.
- **Backspace:** Delete the last entered character.
- **Clear Function:** Reset the current expression.
- **Light & Dark Mode:** Switch between themes.
- **Input Validation:** Detects invalid expressions before evaluation.
- **Responsive Design:** Clean interface across different screen sizes.

## 🛠️ Tech Stack

- HTML5
- CSS3
- JavaScript (Vanilla JS)

## 🧠 What I Learned

This project helped me strengthen my JavaScript fundamentals and understand how expression evaluation works internally.

Some key concepts implemented:

- DOM manipulation and event handling
- JavaScript arrays and string methods
- Regular expressions and tokenization
- Stack data structures using JavaScript arrays
- Two-stack expression evaluation
- Operator precedence and associativity
- Input validation and error handling
- Theme switching using JavaScript

## ⚙️ How It Works

The calculator uses a **two-stack approach** to evaluate mathematical expressions.

1. **Tokenization:** Converts the entered expression into numbers and operators.
2. **Stack-based Evaluation:** Uses separate stacks for numbers and operators.
3. **Precedence Handling:** Evaluates multiplication, division, and remainder before addition and subtraction.
4. **Final Evaluation:** Processes remaining operators and returns the result.

This approach allows the calculator to evaluate expressions such as:

```text
10 + 5 * 2 = 20
```

rather than simply calculating from left to right.

## 🚀 Getting Started

1. Clone the repository:

```bash
git clone YOUR_REPOSITORY_URL
```

2. Navigate to the project directory:

```bash
cd Calculator
```

3. Open `index.html` in your browser.

Alternatively, use the **Live Server** extension in VS Code for local development.

## 📁 Project Structure

```text
Calculator/
│
├── index.html
├── index.css
├── script.js
└── README.md
```

## 🔮 Future Improvements

- Keyboard input support
- Parentheses and advanced mathematical operations
- Improved handling of negative numbers
- Calculation history
- Enhanced accessibility
- Dark Mode

## 👨‍💻 Author

**Mayank Solanki**

- GitHub: [MayankSolanki1009](https://github.com/MayankSolanki1009)
- LinkedIn:www.linkedin.com/in/mayank-solanki-113a14386

---

⭐ If you find this project useful, consider giving the repository a star!
