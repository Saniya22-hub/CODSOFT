const display = document.getElementById('display');
let currentInput = '';
let previousInput = '';
let operation = null;
let shouldResetScreen = false;

function updateDisplay() {
    display.value = currentInput || '0';
}

function clearDisplay() {
    currentInput = '';
    previousInput = '';
    operation = null;
    shouldResetScreen = false;
    updateDisplay();
}

function backspace() {
    if (currentInput.length > 0) {
        currentInput = currentInput.slice(0, -1);
        updateDisplay();
    }
}

function appendToDisplay(value) {
    if (shouldResetScreen) {
        currentInput = '';
        shouldResetScreen = false;
    }
    
    if (value === '.' && currentInput.includes('.')) {
        return;
    }
    
    if (['+', '-', '*', '/'].includes(value)) {
        if (operation && !shouldResetScreen) {
            calculate();
        }
        previousInput = currentInput;
        operation = value;
        shouldResetScreen = true;
    } else {
        currentInput += value;
        updateDisplay();
    }
}

function calculate() {
    if (!operation || !previousInput) {
        return;
    }
    
    let result;
    const prev = parseFloat(previousInput);
    const current = parseFloat(currentInput);
    
    switch (operation) {
        case '+':
            result = prev + current;
            break;
        case '-':
            result = prev - current;
            break;
        case '*':
            result = prev * current;
            break;
        case '/':
            if (current === 0) {
                alert('Error: Cannot divide by zero');
                clearDisplay();
                return;
            }
            result = prev / current;
            break;
        default:
            return;
    }
    
    currentInput = result.toString();
    operation = null;
    previousInput = '';
    shouldResetScreen = true;
    updateDisplay();
}

function handleKeyboardInput(e) {
    if (e.key >= '0' && e.key <= '9') {
        appendToDisplay(e.key);
    } else if (e.key === '.') {
        appendToDisplay('.');
    } else if (e.key === '+' || e.key === '-' || e.key === '*' || e.key === '/') {
        appendToDisplay(e.key);
    } else if (e.key === 'Enter' || e.key === '=') {
        calculate();
    } else if (e.key === 'Escape' || e.key === 'c' || e.key === 'C') {
        clearDisplay();
    } else if (e.key === 'Backspace') {
        backspace();
    }
}

document.addEventListener('keydown', handleKeyboardInput);

updateDisplay();
