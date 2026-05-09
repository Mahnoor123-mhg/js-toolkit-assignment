// Function 1: Show greeting message
function showGreeting() {
  const studentName = "Qasim Ali";
  const message = `Hello ${studentName}, welcome to JavaScript Toolkit Assignment!`;

  document.getElementById("output").innerText = message;
}

// Function 2: Calculate sum of two numbers
function calculateSum() {
  const num1 = 20;
  const num2 = 30;
  const sum = num1 + num2;

  document.getElementById("output").innerText = `The sum of ${num1} and ${num2} is ${sum}`;
}