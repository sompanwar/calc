const num1Input = document.getElementById("num1")
const num2Input = document.getElementById("num2")
const sum = document.getElementById("sum")

function add(){
    const num1 = parseFloat(num1Input.value)
    const num2 = parseFloat(num2Input.value)
    const result = num1 + num2
    sum.textContent = "sum:" + result
}
function subtract(){
    const num1 = parseFloat(num1Input.value)
    const num2 = parseFloat(num2Input.value)
    const result = num1 - num2
    sum.textContent = "sum:" + result 
}
function multiply(){
    const num1 = parseFloat(num1Input.value)
    const num2 = parseFloat(num2Input.value)
    const result = num1 * num2
    sum.textContent = "sum:" + result
}
function divide() {
    const num1 = parseFloat(num1Input.value) || 0;
    const num2 = parseFloat(num2Input.value) || 0;

    // Check for division by zero
    if (num2 === 0) {
        sum.textContent = "Cannot divide by zero";
    } else {
        const result = num1 / num2;
        sum.textContent = "sum: " + result;
    }
}