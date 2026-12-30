const appName = "My Basic Website";
const userName = "Srikant";

function greet(name) {
  const cleanName = name.trim() || "friend";
  return `Hello, ${cleanName}!`;
}

function calculateAverage(numbers) {
  if (numbers.length === 0) {
    throw new Error("At least one number is required.");
  }

  return numbers.reduce((sum, number) => sum + number, 0) / numbers.length;
}

function parseNumbers(rawNumbers) {
  const values = rawNumbers.split(",").map((value) => value.trim());

  if (values.length === 1 && values[0] === "") {
    throw new Error("Enter at least one number.");
  }

  const numbers = values.map(Number);
  if (numbers.some((number) => !Number.isFinite(number))) {
    throw new Error("Use only valid numbers separated by commas.");
  }

  return numbers;
}

console.log(greet(userName));
console.log("The app is ready.");