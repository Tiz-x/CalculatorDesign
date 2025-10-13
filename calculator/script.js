document.addEventListener('DOMContentLoaded', () => {
    // DOM Elements
    const currentInput = document.getElementById('current-input');
    const historyDisplay = document.getElementById('history');
    const themeToggle = document.getElementById('theme-toggle');
    const buttons = document.querySelectorAll('.btn');
    
    // Calculator state
    let currentValue = '0';
    let previousValue = '';
    let operation = null;
    let shouldResetScreen = false;
    
    // Theme toggle
    themeToggle.addEventListener('click', () => {
        document.body.classList.toggle('dark-theme');
        const icon = themeToggle.querySelector('i');
        if (document.body.classList.contains('dark-theme')) {
            icon.classList.replace('fa-moon', 'fa-sun');
        } else {
            icon.classList.replace('fa-sun', 'fa-moon');
        }
    });
    
    // Add event listeners to all buttons
    buttons.forEach(button => {
        button.addEventListener('click', () => {
            // Add button press animation
            button.classList.add('pressed');
            setTimeout(() => button.classList.remove('pressed'), 100);
            
            if (button.classList.contains('number')) {
                inputNumber(button.dataset.value);
            } else if (button.classList.contains('operator')) {
                handleOperator(button.dataset.action);
            } else if (button.classList.contains('equals')) {
                calculate();
            } else if (button.classList.contains('function')) {
                handleFunction(button.dataset.action);
            }
            
            updateDisplay();
        });
    });
    
    // Handle keyboard input
    document.addEventListener('keydown', (event) => {
        if (event.key >= '0' && event.key <= '9') {
            inputNumber(event.key);
        } else if (event.key === '.') {
            inputNumber('.');
        } else if (event.key === '+') {
            handleOperator('add');
        } else if (event.key === '-') {
            handleOperator('subtract');
        } else if (event.key === '*') {
            handleOperator('multiply');
        } else if (event.key === '/') {
            handleOperator('divide');
        } else if (event.key === '%') {
            handleFunction('percent');
        } else if (event.key === 'Enter' || event.key === '=') {
            calculate();
        } else if (event.key === 'Escape') {
            handleFunction('clear');
        } else if (event.key === 'Backspace') {
            handleFunction('backspace');
        }
        
        updateDisplay();
    });
    
    // Input number
    function inputNumber(number) {
        if (shouldResetScreen) {
            currentValue = '';
            shouldResetScreen = false;
        }
        
        // Handle decimal point
        if (number === '.' && currentValue.includes('.')) return;
        
        // Handle initial zero
        if (currentValue === '0' && number !== '.') {
            currentValue = number;
        } else {
            currentValue += number;
        }
    }
    
    // Handle operator
    function handleOperator(op) {
        if (operation !== null) calculate();
        
        previousValue = currentValue;
        operation = op;
        shouldResetScreen = true;
        
        // Update history display
        const operatorSymbol = getOperatorSymbol(op);
        historyDisplay.textContent = `${previousValue} ${operatorSymbol}`;
    }
    
    // Calculate result
    function calculate() {
        if (operation === null || shouldResetScreen) return;
        
        const prev = parseFloat(previousValue);
        const current = parseFloat(currentValue);
        let result = 0;
        
        switch (operation) {
            case 'add':
                result = prev + current;
                break;
            case 'subtract':
                result = prev - current;
                break;
            case 'multiply':
                result = prev * current;
                break;
            case 'divide':
                if (current === 0) {
                    currentValue = 'Error';
                    previousValue = '';
                    operation = null;
                    updateDisplay();
                    return;
                }
                result = prev / current;
                break;
        }
        
        // Update history display
        const operatorSymbol = getOperatorSymbol(operation);
        historyDisplay.textContent = `${previousValue} ${operatorSymbol} ${currentValue} =`;
        
        // Format result
        currentValue = formatResult(result);
        operation = null;
        shouldResetScreen = true;
    }
    
    // Handle function buttons
    function handleFunction(func) {
        switch (func) {
            case 'clear':
                currentValue = '0';
                previousValue = '';
                operation = null;
                historyDisplay.textContent = '';
                break;
            case 'backspace':
                if (currentValue.length === 1 || currentValue === 'Error') {
                    currentValue = '0';
                } else {
                    currentValue = currentValue.slice(0, -1);
                }
                break;
            case 'percent':
                currentValue = (parseFloat(currentValue) / 100).toString();
                break;
            case 'plusminus':
                currentValue = (parseFloat(currentValue) * -1).toString();
                break;
        }
    }
    
    // Update display
    function updateDisplay() {
        if (currentValue === 'Error') {
            currentInput.textContent = 'Error';
        } else {
            // Format large numbers with commas
            currentInput.textContent = formatDisplayNumber(currentValue);
        }
    }
    
    // Helper functions
    function getOperatorSymbol(op) {
        switch (op) {
            case 'add': return '+';
            case 'subtract': return '−';
            case 'multiply': return '×';
            case 'divide': return '÷';
            default: return '';
        }
    }
    
    function formatResult(number) {
        // Convert to string and limit decimal places
        return Number.isInteger(number) ? 
            number.toString() : 
            number.toFixed(8).replace(/\.?0+$/, '');
    }
    
    function formatDisplayNumber(numStr) {
        // Split by decimal point
        const parts = numStr.split('.');
        
        // Format the integer part with commas
        parts[0] = parts[0].replace(/\B(?=(\d{3})+(?!\d))/g, ',');
        
        // Join back with decimal part if it exists
        return parts.length > 1 ? parts.join('.') : parts[0];
    }
    
    // Initialize display
    updateDisplay();
});