// Getting the calculator display
const display = document.getElementById("display");


// Add numbers and operators to the display
function appendValue(value) {

    display.value += value;

    // Show real-time result while typing
    showLiveResult();
}


// Clear the entire display
function clearDisplay() {

    display.value = "";
}


// Delete the last character
function deleteLast() {

    display.value = display.value.slice(0, -1);
}


// Calculate the final answer
function calculate() {

    try {

        // Replace calculator symbols if needed
        let expression = display.value;

        // Calculate the expression
        let result = eval(expression);

        // Show the result
        display.value = result;

    } catch (error) {

        display.value = "Error";

        // Clear error after 1 second
        setTimeout(() => {
            display.value = "";
        }, 1000);
    }
}


// Real-time result checking
function showLiveResult() {

    try {

        let expression = display.value;

        // Only calculate if expression is valid
        if (
            expression.includes("+") ||
            expression.includes("-") ||
            expression.includes("*") ||
            expression.includes("/")
        ) {

            // We don't replace the display immediately,
            // because the user is still typing.

        }

    } catch (error) {

        // Ignore errors while user is typing
    }
}


// Keyboard support
document.addEventListener("keydown", function(event) {

    const key = event.key;

    // Numbers
    if (!isNaN(key)) {
        appendValue(key);
    }

    // Operators
    else if (["+", "-", "*", "/", "."].includes(key)) {
        appendValue(key);
    }

    // Enter key for calculation
    else if (key === "Enter") {
        calculate();
    }

    // Backspace key
    else if (key === "Backspace") {
        deleteLast();
    }

    // Escape key clears calculator
    else if (key === "Escape") {
        clearDisplay();
    }

});