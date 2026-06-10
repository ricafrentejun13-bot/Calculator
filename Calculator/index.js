// Arithmetic examples using operands and operators.
const students = 30;
const adjustedStudents = students - 1;

const num1Input = document.getElementById('num1');
const num2Input = document.getElementById('num2');
const operatorSelect = document.getElementById('operator');
const calculateButton = document.getElementById('calculateBtn');
const resultElement = document.getElementById('result');
const demoElement = document.getElementById('demoText');

function calculateResult(first, second, operator) {
  switch (operator) {
    case '+':
      return first + second;
    case '-':
      return first - second;
    case '*':
      return first * second;
    case '/':
      if (second === 0) {
        throw new Error('Cannot divide by zero.');
      }
      return first / second;
    case '%':
      if (second === 0) {
        throw new Error('Cannot use modulo with zero.');
      }
      return first % second;
    default:
      throw new Error('Unsupported operator.');
  }
}

function updateResult() {
  try {
    const first = Number(num1Input.value);
    const second = Number(num2Input.value);
    const operator = operatorSelect.value;
    const answer = calculateResult(first, second, operator);

    resultElement.textContent = `Result: ${first} ${operator} ${second} = ${answer}`;
  } catch (error) {
    resultElement.textContent = error.message;
  }
}

function showDemo() {
  demoElement.textContent = `example: ${students} - 1 = ${adjustedStudents}`;
}

calculateButton.addEventListener('click', updateResult);
[num1Input, num2Input, operatorSelect].forEach((element) => {
  element.addEventListener('change', updateResult);
});

showDemo();
updateResult();