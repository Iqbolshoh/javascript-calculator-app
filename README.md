# 🧮 JavaScript Calculator

![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=flat-square&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=flat-square&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-ES6-F7DF1E?style=flat-square&logo=javascript&logoColor=black)
![No eval](https://img.shields.io/badge/eval-not%20used-blueviolet?style=flat-square)
![No build step](https://img.shields.io/badge/build-none-lightgrey?style=flat-square)
![License](https://img.shields.io/badge/license-MIT-green?style=flat-square)

**JavaScript Calculator** is a clean, card-style **calculator web app** written in plain **HTML, CSS and JavaScript**. It handles the four basic operations in the right order, along with decimals and percentages. You can use it with a **mouse, touch or keyboard**, and it keeps your last **20 calculations** in a history panel that is still there after a page reload. A small built-in evaluator reads the expressions, so the app does **not use `eval()`**. There is no framework and no build step.

![JavaScript Calculator on desktop](./screenshots/desktop-result.jpg)

## 📑 Table of Contents

- [Features](#-features)
- [Screenshots](#-screenshots)
- [How to Use](#-how-to-use)
- [Getting Started](#-getting-started)
- [Project Structure](#-project-structure)
- [Tech Stack](#-tech-stack)
- [Contributing](#-contributing)
- [License](#-license)
- [Connect with Me](#-connect-with-me)

## ✨ Features

- ➕ **Four operations**: addition, subtraction, multiplication and division, chained in one expression (`1250×12+340-75.5`).
- 🧠 **Real order of operations**: `×` and `÷` are worked out before `+` and `-`, so `2+3×4 = 14`.
- 🔢 **Correct decimals**: each number can have one decimal point (`1.5+2.5` works), a leading `.` becomes `0.`, and floating-point noise is hidden (`0.1+0.2 = 0.3`).
- 💯 **Percent**: turns the number you are typing into a percentage (`200+50%` → `200+0.5`).
- 🔁 **Keep going after `=`**: press an operator to continue from the result, or a digit to start a new calculation.
- 🚫 **Friendly errors**: dividing by zero shows `Error` instead of `Infinity`, and the next key starts fresh. An operator left at the end is ignored (`5+ =` gives `5`).
- 🕘 **Saved history**: the last 20 calculations are kept in `localStorage`. Tap one to load its result, or delete entries one at a time or all at once.
- ⌨️ **Full keyboard support**: digits, `+ - * /`, `Enter`, `Backspace`, `Esc` and more (see the [shortcut table](#keyboard-shortcuts)).
- 📏 **Long expressions fit**: the font shrinks and the newest characters stay in view.
- 📱 **Responsive and accessible**: works on phones down to 320 px, icon buttons have `aria-label`s, screen readers announce the display through `aria-live`, and focus rings are visible.
- 🔒 **No `eval()`**: a tokenizer and a precedence-based evaluator accept only numbers and the four operators.

## 📸 Screenshots

### 💻 Desktop

| Result | History panel |
| :---: | :---: |
| <img src="./screenshots/desktop-result.jpg" alt="Desktop, a calculated result" width="420"> | <img src="./screenshots/desktop-history.jpg" alt="Desktop, history panel open" width="420"> |

### 📱 Mobile

| Typing | Result | Division by zero |
| :---: | :---: | :---: |
| <img src="./screenshots/mobile-typing.jpg" alt="Mobile, typing an expression" width="220"> | <img src="./screenshots/mobile-result.jpg" alt="Mobile, the result" width="220"> | <img src="./screenshots/mobile-error.jpg" alt="Mobile, division by zero shows Error" width="220"> |

| History | Empty history |
| :---: | :---: |
| <img src="./screenshots/mobile-history.jpg" alt="Mobile, history panel" width="220"> | <img src="./screenshots/mobile-history-empty.jpg" alt="Mobile, empty history" width="220"> |

## 🧭 How to Use

### Buttons

| Button | What it does |
| --- | --- |
| `0`–`9`, `.` | Type a number (one decimal point per number) |
| `÷` `×` `−` `+` | Add an operator. Pressing another one right after replaces it |
| `=` | Work out the expression and save it to the history |
| `AC` | Clear everything |
| ⌫ | Delete the last character (after a result or an error, it clears the display) |
| `%` | Divide the number you are typing by 100 |
| 🕘 (top left) | Open the history panel |

### Keyboard shortcuts

| Key | Action |
| --- | --- |
| `0`–`9` | Digits |
| `.` or `,` | Decimal point |
| `+` `-` `*` `/` (also `x`) | Operators |
| `Enter` or `=` | Calculate |
| `Backspace` | Delete the last character |
| `Esc` or `Delete` | Clear all (`Esc` closes the history panel when it is open) |
| `%` | Percent |
| `H` | Open the history panel |

### History

- Each finished calculation is saved in your browser (`localStorage` key `calculatorHistory`), newest first, up to 20 items.
- Click an entry to put its result back on the display and keep calculating with it.
- 🗑 deletes one entry. **Clear History** deletes them all.

## 🚀 Getting Started

### Requirements

- Any modern browser (Chrome, Firefox, Safari, Edge)
- Internet access, but only for the Font Awesome icons, which load from a CDN

### 1️⃣ Clone the repository

```bash
git clone https://github.com/Iqbolshoh/javascript-calculator-app.git
cd javascript-calculator-app
```

### 2️⃣ Open it

Double-click `index.html`, or serve the folder locally:

```bash
python3 -m http.server 8000
```

### 3️⃣ View it in your browser

<http://localhost:8000>

## 🗂 Project Structure

```
javascript-calculator-app/
├── index.html            # Calculator markup: display, keypad, history panel
├── src/
│   ├── css/styles.css    # Card layout, keypad grid, slide-in history panel, mobile tweaks
│   └── js/script.js      # Input handling, safe evaluator, keyboard shortcuts, localStorage history
├── screenshots/          # Images used in this README
├── favicon.ico
└── LICENSE
```

### How the evaluation works

1. `tokenize()` splits the display text into numbers and operators. A `-` at the start is read as a negative sign, so a result like `-3` can be used again.
2. `evaluate()` checks that numbers and operators take turns, then works through them with two stacks so that `×` and `÷` come before `+` and `-`.
3. Division by zero, or a result that is not a finite number, throws an error and the display shows `Error`.
4. The result is rounded to 12 significant digits to hide binary floating-point noise.

## 🛠 Tech Stack

![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)
![Font Awesome](https://img.shields.io/badge/Font_Awesome-528DD7?style=for-the-badge&logo=fontawesome&logoColor=white)

## 🤝 Contributing

Contributions are welcome! Some ideas:

- brackets and a `±` (change sign) button;
- memory keys (`M+`, `M−`, `MR`, `MC`);
- a dark / light theme switch with `prefers-color-scheme`;
- thousands separators on the display (`15,264.5`);
- a scientific mode (square root, powers, trigonometry);
- unit tests for `tokenize()` and `evaluate()`.

1. Fork the repository.
2. Create a branch: `git checkout -b feature/my-idea`.
3. Commit your changes: `git commit -m "Add my idea"`.
4. Push the branch and open a pull request.

## 📄 License

This project is open-source and available under the [MIT License](./LICENSE).

## 📬 Connect with Me

💬 I love meeting new people and discussing tech, business, and creative ideas. Let's connect! You can reach me on these platforms:

<div align="center">

[![Website](https://img.shields.io/badge/Website-4285F4?style=for-the-badge&logo=googlechrome&logoColor=white)](https://iqbolshoh.uz)
[![Gmail](https://img.shields.io/badge/Gmail-EA4335?style=for-the-badge&logo=gmail&logoColor=white)](mailto:iilhomjonov777@gmail.com)
[![GitHub](https://img.shields.io/badge/GitHub-181717?style=for-the-badge&logo=github&logoColor=white)](https://github.com/iqbolshoh)
[![LinkedIn](https://img.shields.io/badge/LinkedIn-0A66C2?style=for-the-badge&logo=linkedin&logoColor=white)](https://linkedin.com/in/iqbolshoh)
[![Telegram](https://img.shields.io/badge/Telegram-26A5E4?style=for-the-badge&logo=telegram&logoColor=white)](https://t.me/+998997799333)
[![WhatsApp](https://img.shields.io/badge/WhatsApp-25D366?style=for-the-badge&logo=whatsapp&logoColor=white)](https://wa.me/998997799333)
[![Instagram](https://img.shields.io/badge/Instagram-E4405F?style=for-the-badge&logo=instagram&logoColor=white)](https://instagram.com/iqbolshoh.dev)
[![X](https://img.shields.io/badge/X-000000?style=for-the-badge&logo=x&logoColor=white)](https://x.com/iqbolshoh_dev)
[![YouTube](https://img.shields.io/badge/YouTube-FF0000?style=for-the-badge&logo=youtube&logoColor=white)](https://www.youtube.com/@iqbolshoh_dev)

</div>
