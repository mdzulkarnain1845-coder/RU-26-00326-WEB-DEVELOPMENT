const num1Input = document.getElementById("num1");
const num2Input = document.getElementById("num2");
const resultElement = document.getElementById("result");

function getNumbers() {
    const a = parseFloat(num1Input.value);
    const b = parseFloat(num2Input.value);
    return { a, b };
}

function add(a, b) {
    return a + b;
}

function subtract(a, b) {
    return a - b;
}

function multiply(a, b) {
    return a * b;
}

function divide(a, b) {
    if (b === 0) {
        return "Error: Division by zero is not allowed.";
    }
    return a / b;
}

function displayResult(value) {
    resultElement.textContent = "Result: " + value;
}

document.getElementById("addBtn").addEventListener("click", () => {
    const { a, b } = getNumbers();
    if (Number.isNaN(a) || Number.isNaN(b)) {
        displayResult("Please enter both numbers.");
        return;
    }
    displayResult(add(a, b));
});

document.getElementById("subBtn").addEventListener("click", () => {
    const { a, b } = getNumbers();
    if (Number.isNaN(a) || Number.isNaN(b)) {
        displayResult("Please enter both numbers.");
        return;
    }
    displayResult(subtract(a, b));
});

document.getElementById("mulBtn").addEventListener("click", () => {
    const { a, b } = getNumbers();
    if (Number.isNaN(a) || Number.isNaN(b)) {
        displayResult("Please enter both numbers.");
        return;
    }
    displayResult(multiply(a, b));
});

document.getElementById("divBtn").addEventListener("click", () => {
    const { a, b } = getNumbers();
    if (Number.isNaN(a) || Number.isNaN(b)) {
        displayResult("Please enter both numbers.");
        return;
    }
    displayResult(divide(a, b));
});