// ===================================================================
// DO NOT MODIFY THE CODE BELOW - Call or reference them in your code as needed
// ===================================================================

function updateDisplay(value) {
  const display = document.getElementById("display");
  display.value = String(parseFloat(value));
}

function setDisplay(value) {
  const display = document.getElementById("display");
  display.value = String(value);
}

function getDisplay(value) {
  const display = document.getElementById("display");
  display.value = value;
}

//Set up display to show zero when starting
updateDisplay(0);

// ===================================================================
// DO NOT MODIFY THE CODE Above - Call or reference them in your code as needed
// ===================================================================

/**
 * Main input handler called from HTML buttons
 * This function receives ALL button clicks and routes them to the appropriate handler
 * @param {string} input - The input value from button clicks
 *
 * HINT: This function should:
 * 1. Check if input is a number (0-9) and handle number input
 * 2. Check if input is an operator (+, -, *, /) and handle operator input
 * 3. Check if input is a decimal point (.) and handle decimal input
 * 4. Check if input is equals (=) and execute the operation
 * 5. Check if input is clear (C) and reset the calculator
 * 6. Don't forget to call updateDisplay() at the end to refresh the screen!
 */
function handleInput(input) {
  console.log(`Button clicked: ${input}`);
  // Your code here

switch(input) {
  case 'C':
    resetCalculator()
    break;
  case 'CE':
    resetCalculator()
    break;
  case '+':
    handleOperator(input)
    break;
  case '-':
    handleOperator(input)
    break;
  case '*':
    handleOperator(input)
    break;
  case '/':
    handleOperator(input)
    break;
  case '=':
    executeOperation()
    break;
  default:
    handleNumber(input)
}

  // Don't forget to call updateDisplay() at the end!
}

let first = null;
let second = null;
let operator = null;
let awaiting = true;
let displayValue = "0";

/**
 * Handles number input (0-9)
 * @param {string} number - The number that was clicked
 */
function handleNumber(number) {

  if (awaiting) {
  displayValue = number
  awaiting = false
  } else {
  displayValue = displayValue === "0" ? number : displayValue + number
  }
  updateDisplay(displayValue)

}

/**
 * Handles decimal point input
 */
function handleDecimal() {

 // not one on the calc at current

}

/**
 * Handles operator input (+, -, *, /)
 * @param {string} nextOperator - The operator that was clicked
 */
function handleOperator(nextOperator) {

  first = parseFloat(displayValue)
  operator = nextOperator
  awaiting = true
  displayValue = "0"
  updateDisplay(displayValue)

}

/**
 * Executes the calculation when = is pressed
 */
function executeOperation() {

  if (operator === null) 
    return; // nothing to do when no operation has been requested

  second = parseFloat(displayValue)
  let result = null

  switch(operator) {
    case '+':
      result = first + second
      break;
    case '-':
      result = first - second
      break;
    case '*':
      result = first * second
      break;
    case '/':
      if(second === 0){
        result = 'Error'
      } else {
        result = first / second
      }
      break;
  }

  displayValue = String(result)
  updateDisplay(displayValue)

  // First becomes the result value to allow continuation.
  first = result === "Error" ? null : result
  operator = null
  awaiting = true  // continuation of logic from previous
}

/**
 * Resets the calculator (C button)
 */
function resetCalculator() {
  
  first = null;
  second = null;
  operator = null;
  awaiting = false;
  displayValue = "0";

  updateDisplay(displayValue)
}
