const historyBtn = document.querySelector('.history-btn');
const historyPanel = document.querySelector('.history-panel');
const closeHistoryBtn = document.querySelector('.close-history');
const clearHistoryBtn = document.querySelector('.clear-history');
const historyItems = document.querySelector('.history-items');
const previousOperand = document.querySelector('.previous-operand');
const currentOperand = document.querySelector('.current-operand');
const clearButton = document.querySelector('.clear');
const backspaceButton = document.querySelector('.backspace');
const numberButtons = document.querySelectorAll('.number');
const operatorButtons = document.querySelectorAll('.operator');
const equalsButton = document.querySelector('.equals');
const percentButton = document.querySelector('.percent');

const OPERATORS = ['+', '-', '×', '÷'];
const ERROR = 'Error';
const HISTORY_KEY = 'calculatorHistory';
const HISTORY_LIMIT = 20;

let calculationHistory = loadHistory();
// True right after "=": the next digit starts a new calculation,
// the next operator continues from the result.
let justEvaluated = false;

function loadHistory() {
    try {
        const saved = JSON.parse(localStorage.getItem(HISTORY_KEY));
        return Array.isArray(saved) ? saved : [];
    } catch {
        return [];
    }
}

function saveHistory() {
    localStorage.setItem(HISTORY_KEY, JSON.stringify(calculationHistory));
}

function isOperator(char) {
    return OPERATORS.includes(char);
}

function getDisplay() {
    return currentOperand.textContent;
}

function setDisplay(value) {
    const text = String(value);
    currentOperand.textContent = text;
    currentOperand.classList.toggle('long', text.length > 9 && text.length <= 14);
    currentOperand.classList.toggle('longer', text.length > 14);
    // Keep the newest characters in view when the text is wider than the display.
    currentOperand.scrollLeft = currentOperand.scrollWidth;
}

// The number currently being typed (everything after the last operator).
function lastNumber(expression) {
    const match = expression.match(/(?:^-)?[\d.]+(?:e[+-]?\d+)?$/);
    return match ? match[0] : '';
}

// ---------- Safe expression evaluation (no eval) ----------

function tokenize(expression) {
    const tokens = [];
    let i = 0;
    while (i < expression.length) {
        const char = expression[i];
        const expectNumber = tokens.length === 0 || isOperator(tokens[tokens.length - 1]);

        if (isOperator(char) && !(char === '-' && expectNumber)) {
            tokens.push(char);
            i++;
            continue;
        }

        const match = expression.slice(i).match(/^-?(?:\d+\.?\d*|\.\d+)(?:e[+-]?\d+)?/);
        if (!match) throw new Error('Invalid expression');
        tokens.push(parseFloat(match[0]));
        i += match[0].length;
    }
    return tokens;
}

function applyOperator(a, operator, b) {
    switch (operator) {
        case '+': return a + b;
        case '-': return a - b;
        case '×': return a * b;
        case '÷':
            if (b === 0) throw new Error('Division by zero');
            return a / b;
    }
    throw new Error('Unknown operator');
}

// Evaluates "number (operator number)*" with the usual precedence (× ÷ before + -).
function evaluate(expression) {
    const tokens = tokenize(expression);
    if (tokens.length === 0 || tokens.length % 2 === 0) throw new Error('Invalid expression');

    const precedence = { '+': 1, '-': 1, '×': 2, '÷': 2 };
    const values = [];
    const ops = [];
    const reduce = () => {
        const b = values.pop();
        const a = values.pop();
        values.push(applyOperator(a, ops.pop(), b));
    };

    tokens.forEach((token, index) => {
        const isNumberSlot = index % 2 === 0;
        if (isNumberSlot !== (typeof token === 'number')) throw new Error('Invalid expression');
        if (isNumberSlot) {
            if (Number.isNaN(token)) throw new Error('Invalid expression');
            values.push(token);
            return;
        }
        while (ops.length && precedence[ops[ops.length - 1]] >= precedence[token]) reduce();
        ops.push(token);
    });
    while (ops.length) reduce();

    const result = values[0];
    if (!Number.isFinite(result)) throw new Error('Result out of range');
    // Hide floating-point noise such as 0.1 + 0.2 = 0.30000000000000004.
    return parseFloat(result.toPrecision(12));
}

// ---------- Input handlers ----------

function inputDigit(value) {
    let display = getDisplay();
    if (justEvaluated || display === ERROR) {
        previousOperand.textContent = '';
        display = '0';
        justEvaluated = false;
    }

    const current = lastNumber(display);
    if (value === '.') {
        if (current.includes('.') || current.includes('e')) return;
        setDisplay(current === '' ? display + '0.' : display + '.');
        return;
    }

    // Replace a lone leading zero ("0" -> "7", "5+0" -> "5+7").
    if (current === '0' || current === '-0') {
        setDisplay(display.slice(0, -1) + value);
    } else {
        setDisplay(display + value);
    }
}

function inputOperator(operator) {
    let display = getDisplay();
    if (display === ERROR) return;
    justEvaluated = false;

    if (display.endsWith('.')) display = display.slice(0, -1);
    setDisplay(isOperator(display.slice(-1))
        ? display.slice(0, -1) + operator
        : display + operator);
}

function clearAll() {
    previousOperand.textContent = '';
    setDisplay('0');
    justEvaluated = false;
}

function backspace() {
    if (getDisplay() === ERROR || justEvaluated) {
        clearAll();
        return;
    }
    const next = getDisplay().slice(0, -1);
    setDisplay(next === '' || next === '-' ? '0' : next);
}

function percent() {
    const display = getDisplay();
    const current = lastNumber(display);
    if (display === ERROR || current === '' || current === '-') return;
    const value = parseFloat((parseFloat(current) / 100).toPrecision(12));
    setDisplay(display.slice(0, display.length - current.length) + value);
    justEvaluated = false;
}

function calculate() {
    let expression = getDisplay();
    if (expression === ERROR) return;
    // Ignore a dangling operator: "5+" = 5.
    while (isOperator(expression.slice(-1))) expression = expression.slice(0, -1);
    if (!expression) return;

    try {
        const result = evaluate(expression);
        previousOperand.textContent = `${expression} =`;
        setDisplay(String(result));
        justEvaluated = true;

        // Only real calculations go to the history, not a lone number.
        if (tokenize(expression).length > 1) {
            calculationHistory.push({ expression, result: String(result) });
            if (calculationHistory.length > HISTORY_LIMIT) calculationHistory.shift();
            saveHistory();
            updateHistoryDisplay();
        }
    } catch {
        previousOperand.textContent = expression;
        setDisplay(ERROR);
        justEvaluated = true;
    }
}

// ---------- History panel ----------

function openHistory() {
    historyPanel.classList.add('active');
}

function closeHistory() {
    historyPanel.classList.remove('active');
}

function updateHistoryDisplay() {
    historyItems.innerHTML = calculationHistory.length
        ? ''
        : '<div class="no-history"><i class="fas fa-info-circle"></i> No calculations yet</div>';

    calculationHistory.slice().reverse().forEach((item, reversedIndex) => {
        const index = calculationHistory.length - 1 - reversedIndex;
        const historyItem = document.createElement('div');
        historyItem.className = 'history-item';
        historyItem.innerHTML = `
            <div class="history-item-content">
                <div class="history-expression"></div>
                <div class="history-result"></div>
            </div>
            <button class="delete-history-item" aria-label="Delete this calculation">
                <i class="fas fa-trash"></i>
            </button>
        `;
        // textContent, not innerHTML: the values come from localStorage.
        historyItem.querySelector('.history-expression').textContent = item.expression;
        historyItem.querySelector('.history-result').textContent = item.result;

        historyItem.querySelector('.history-item-content').addEventListener('click', () => {
            previousOperand.textContent = `${item.expression} =`;
            setDisplay(String(item.result));
            justEvaluated = true;
            closeHistory();
        });

        historyItem.querySelector('.delete-history-item').addEventListener('click', (e) => {
            e.stopPropagation();
            calculationHistory.splice(index, 1);
            saveHistory();
            updateHistoryDisplay();
        });

        historyItems.appendChild(historyItem);
    });
}

// ---------- Wiring ----------

historyBtn.addEventListener('click', openHistory);
historyBtn.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        e.stopPropagation();
        openHistory();
    }
});
closeHistoryBtn.addEventListener('click', closeHistory);

clearHistoryBtn.addEventListener('click', () => {
    calculationHistory = [];
    saveHistory();
    updateHistoryDisplay();
});

numberButtons.forEach(button => {
    button.addEventListener('click', () => inputDigit(button.textContent.trim()));
});
operatorButtons.forEach(button => {
    button.addEventListener('click', () => inputOperator(button.dataset.op));
});
clearButton.addEventListener('click', clearAll);
backspaceButton.addEventListener('click', backspace);
percentButton.addEventListener('click', percent);
equalsButton.addEventListener('click', calculate);

const KEY_OPERATORS = { '+': '+', '-': '-', '*': '×', 'x': '×', 'X': '×', '/': '÷' };

document.addEventListener('keydown', (e) => {
    if (e.ctrlKey || e.metaKey || e.altKey) return;
    const { key } = e;

    if (historyPanel.classList.contains('active')) {
        if (key === 'Escape') closeHistory();
        return;
    }

    if (/^[0-9]$/.test(key)) inputDigit(key);
    else if (key === '.' || key === ',') inputDigit('.');
    else if (key in KEY_OPERATORS) inputOperator(KEY_OPERATORS[key]);
    else if (key === 'Enter' || key === '=') calculate();
    else if (key === 'Backspace') backspace();
    else if (key === 'Escape' || key === 'Delete') clearAll();
    else if (key === '%') percent();
    else if (key === 'h' || key === 'H') openHistory();
    else return;

    // Keeps Enter from also "clicking" a focused on-screen button.
    e.preventDefault();
});

setDisplay('0');
updateHistoryDisplay();
