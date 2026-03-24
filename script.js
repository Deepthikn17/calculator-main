let firstNumber = null;
let operator = null;
let secondNumber = null;

const display = document.getElementById("display");

// Update display
function updateDisplay(value) {
  display.textContent = value;
}

// Append number
function appendNumber(num) {
  if (operator === null) {
    // entering first number
    if (firstNumber === null) {
      firstNumber = num;
    } else {
      firstNumber += num;
    }
  } else {
    // entering second number
    if (secondNumber === null) {
      secondNumber = num;
    } else {
      secondNumber += num;
    }
  }

  updateExpression();
}

// Add decimal
function addDecimal() {
  if (operator === null) {
    if (!firstNumber.includes(".")) {
      firstNumber = firstNumber ? firstNumber + "." : "0.";
    }
  } else {
    if (!secondNumber || !secondNumber.includes(".")) {
      secondNumber = secondNumber ? secondNumber + "." : "0.";
    }
  }

  updateExpression();
}

// Set operator
function setOperator(op) {
  if (firstNumber === null) return;

  if (secondNumber !== null) {
    calculate();
  }

  operator = op;
  updateExpression();
}

// Update display expression
function updateExpression() {
  let exp = firstNumber || "";

  if (operator) {
    exp += " " + operator;
  }

  if (secondNumber) {
    exp += " " + secondNumber;
  }

  updateDisplay(exp || "0");
}

// Calculate
function calculate() {
  if (firstNumber === null || operator === null || secondNumber === null) return;

  let a = parseFloat(firstNumber);
  let b = parseFloat(secondNumber);
  let result;

  if (operator === "/" && b === 0) {
    updateDisplay("Error");
    clearAll();
    return;
  }

  switch (operator) {
    case "+": result = a + b; break;
    case "-": result = a - b; break;
    case "*": result = a * b; break;
    case "/": result = a / b; break;
  }

  result = Math.round(result * 1000) / 1000;

  updateDisplay(result);

  // reset for next calculation
  firstNumber = result.toString();
  operator = null;
  secondNumber = null;
}

// Clear
function clearAll() {
  firstNumber = null;
  operator = null;
  secondNumber = null;
  updateDisplay("0");
}

// Backspace
function backspace() {
  if (secondNumber !== null) {
    secondNumber = secondNumber.slice(0, -1);
    if (secondNumber === "") secondNumber = null;
  } else if (operator !== null) {
    operator = null;
  } else if (firstNumber !== null) {
    firstNumber = firstNumber.slice(0, -1);
    if (firstNumber === "") firstNumber = null;
  }

  updateExpression();
}