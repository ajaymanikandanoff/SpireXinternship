let expression = "";
let hasError = false;
let justCalculated = false;

function updateDisplay(text) {
    let display = document.getElementById("display");
    if (text === "") {
        display.value = "0";
    } else {
        display.value = text.replace(/\*/g, "×").replace(/\//g, "÷").replace(/-/g, "−");
    }
}

function appendNumber(num) {
    if (hasError || justCalculated) {
        expression = "";
        hasError = false;
        justCalculated = false;
    }
    if (expression === "0") {
        expression = num;
    } else {
        expression += num;
    }
    updateDisplay(expression);
}

function appendOperator(op) {
    if (hasError) {
        expression = "";
        hasError = false;
    }
    justCalculated = false;
    if (expression === "") {
        return;
    }
    let lastChar = expression[expression.length - 1];
    if (lastChar === "+" || lastChar === "-" || lastChar === "*" || lastChar === "/") {
        expression = expression.slice(0, -1) + op;
    } else {
        expression += op;
    }
    updateDisplay(expression);
}

function appendDecimal() {
    if (hasError || justCalculated) {
        expression = "";
        hasError = false;
        justCalculated = false;
    }
    let parts = expression.split(/[\+\-\*\/]/);
    let currentNumber = parts[parts.length - 1];
    if (currentNumber.includes(".")) {
        return;
    }
    if (currentNumber === "") {
        expression += "0.";
    } else {
        expression += ".";
    }
    updateDisplay(expression);
}

function clearDisplay() {
    expression = "";
    hasError = false;
    justCalculated = false;
    updateDisplay("");
}

function backspace() {
    if (hasError) {
        clearDisplay();
        return;
    }
    justCalculated = false;
    expression = expression.slice(0, -1);
    updateDisplay(expression);
}

function calculateResult() {
    if (hasError || expression === "") {
        return;
    }

    let lastChar = expression[expression.length - 1];
    if (lastChar === "+" || lastChar === "-" || lastChar === "*" || lastChar === "/") {
        expression = expression.slice(0, -1);
    }

    if (expression === "") {
        updateDisplay("");
        return;
    }

    let tokens = expression.match(/(\d+\.?\d*|\.\d+|[\+\-\*\/])/g);
    if (!tokens) {
        return;
    }

    // Handle leading negative result stored from a previous calculation (e.g. "-5+2")
    let values = [];
    let i = 0;
    if (tokens[0] === "-" && tokens.length > 1) {
        values.push(Number("-" + tokens[1]));
        i = 2;
    } else {
        values.push(Number(tokens[0]));
        i = 1;
    }

    while (i < tokens.length) {
        values.push(tokens[i]);
        values.push(Number(tokens[i + 1]));
        i += 2;
    }

    // First pass: multiplication and division
    let firstPass = [values[0]];
    for (let j = 1; j < values.length; j += 2) {
        let op = values[j];
        let nextNum = values[j + 1];

        if (op === "*") {
            firstPass[firstPass.length - 1] *= nextNum;
        } else if (op === "/") {
            if (nextNum === 0) {
                hasError = true;
                expression = "";
                document.getElementById("display").value = "Cannot divide by zero";
                return;
            }
            firstPass[firstPass.length - 1] /= nextNum;
        } else {
            firstPass.push(op);
            firstPass.push(nextNum);
        }
    }

    // Second pass: addition and subtraction
    let result = firstPass[0];
    for (let k = 1; k < firstPass.length; k += 2) {
        if (firstPass[k] === "+") {
            result += firstPass[k + 1];
        } else if (firstPass[k] === "-") {
            result -= firstPass[k + 1];
        }
    }

    result = Math.round(result * 100000000) / 100000000;
    expression = String(result);
    justCalculated = true;
    updateDisplay(expression);
}
