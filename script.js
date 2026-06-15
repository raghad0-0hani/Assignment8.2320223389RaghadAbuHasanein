// 1. DOM Elements Selection
const screen = document.querySelector('.screen');
const buttons = document.querySelectorAll('.calc-button');

// Variables to manage the calculator state
let currentInput = '0';         // What is currently displayed on the screen
let previousInput = '';        // Stores the first number entered
let operation = null;          // Stores the active operator (+, -, *, /)
let shouldResetScreen = false; // Flag to clear the screen when entering a new number after an operator

// 2. Event Listeners for Buttons
buttons.forEach(button => {
    button.addEventListener('click', () => {
        const buttonText = button.innerText.trim();

        // A) Handle Clear All (C) button
        if (button.classList.contains('btn-clear')) {
            clearAll();
            updateScreen();
            return;
        }

        // B) Handle Backspace (Arrow) button
        if (button.classList.contains('btn-back')) {
            handleBack();
            updateScreen();
            return;
        }

        // C) Handle Equals (=) button
        if (button.classList.contains('btn-equal')) {
            handleEqual();
            updateScreen();
            return;
        }

        // D) Handle Operators (+, -, ×, ÷, %)
        if (button.classList.contains('btn-op')) {
            handleOperator(buttonText);
            updateScreen();
            return;
        }

        // E) Handle Numbers and Decimal Point
        handleNumber(buttonText);
        updateScreen();
    });
});

// 3. Core Calculator Functions

// Updates the calculator display screen
function updateScreen() {
    screen.innerText = currentInput;
}

// Resets all state variables to their defaults
function clearAll() {
    currentInput = '0';
    previousInput = '';
    operation = null;
    shouldResetScreen = false;
}

// Removes the last character entered (Backspace functionality)
function handleBack() {
    if (currentInput.length === 1 || currentInput === '0') {
        currentInput = '0';
    } else {
        currentInput = currentInput.slice(0, -1);
    }
}

// Appends numbers to the current input string
function handleNumber(number) {
    if (currentInput === '0' || shouldResetScreen) {
        currentInput = number;
        shouldResetScreen = false;
    } else {
        // Prevent entering multiple decimal points in a single number
        if (number === '.' && currentInput.includes('.')) return;
        currentInput += number;
    }
}

// Sets the operator and prepares for the next number input
function handleOperator(op) {
    if (operation !== null) {
        calculate(); // If there is a pending operation, calculate it first
    }
    previousInput = currentInput;
    operation = op;
    shouldResetScreen = true; // Next number typed will overwrite the current screen
}

// Handles the logic when the equals button is pressed
function handleEqual() {
    if (operation === null || shouldResetScreen) return;
    calculate();
    operation = null; // Reset the operator after final evaluation
}

// Performs the actual mathematical operations
function calculate() {
    let result = 0;
    const prev = parseFloat(previousInput);
    const current = parseFloat(currentInput);

    // Validate inputs to ensure they are valid numbers
    if (isNaN(prev) || isNaN(current)) return;

    // Evaluate based on the selected mathematical symbol
    switch (operation) {
        case '+':
            result = prev + current;
            break;
        case '−': // Matches the minus sign entity used in HTML
            result = prev - current;
            break;
        case '×':
            result = prev * current;
            break;
        case '÷':
            if (current === 0) {
                currentInput = 'Error'; // Handle division by zero edge case
                return;
            }
            result = prev / current;
            break;
        case '%':
            result = prev % current;
            break;
        default:
            return;
    }

    // Standardize floating point numbers to avoid screen overflow (max 8 decimal places)
    currentInput = parseFloat(result.toFixed(8)).toString();
    previousInput = '';
}