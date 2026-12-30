<<<<<<< HEAD
const loginForm = document.querySelector("#login-form");
const passwordInput = document.querySelector("#password");
const passwordToggle = document.querySelector("#password-toggle");
const formMessage = document.querySelector("#form-message");

passwordToggle.addEventListener("click", () => {
  const shouldShowPassword = passwordInput.type === "password";
  passwordInput.type = shouldShowPassword ? "text" : "password";
  passwordToggle.textContent = shouldShowPassword ? "Hide" : "Show";
  passwordToggle.setAttribute("aria-pressed", String(shouldShowPassword));
});

loginForm.addEventListener("submit", (event) => {
  event.preventDefault();
  formMessage.textContent = "This demo form is ready to connect to an authentication service.";
});

document.querySelector("#forgot-password").addEventListener("click", (event) => {
  event.preventDefault();
  formMessage.textContent = "Password reset is not set up in this demo yet.";
});

document.querySelector("#signup-link").addEventListener("click", (event) => {
  event.preventDefault();
  formMessage.textContent = "Account creation is not set up in this demo yet.";
});
=======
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

const greeting = document.querySelector("#greeting");
const nameInput = document.querySelector("#name-input");
const greetButton = document.querySelector("#greet-button");
const numbersInput = document.querySelector("#numbers-input");
const averageButton = document.querySelector("#average-button");
const averageResult = document.querySelector("#average-result");
const counterText = document.querySelector("#counter");
const counterButton = document.querySelector("#counter-button");
const resetButton = document.querySelector("#reset-button");
const themeButton = document.querySelector("#theme-button");

let count = 0;

greetButton.addEventListener("click", () => {
  greeting.textContent = greet(nameInput.value);
});

averageButton.addEventListener("click", () => {
  try {
    const numbers = parseNumbers(numbersInput.value);
    const average = calculateAverage(numbers);
    averageResult.textContent = `Average: ${average}`;
    averageResult.classList.remove("error");
  } catch (error) {
    averageResult.textContent = error.message;
    averageResult.classList.add("error");
  }
});

counterButton.addEventListener("click", () => {
  count += 1;
  counterText.textContent = count;
});

resetButton.addEventListener("click", () => {
  count = 0;
  counterText.textContent = count;
});

themeButton.addEventListener("click", () => {
  document.body.classList.toggle("dark");
  const isDark = document.body.classList.contains("dark");
  themeButton.textContent = isDark ? "Switch to Light Theme" : "Switch to Dark Theme";
});

nameInput.value = userName;
greeting.textContent = greet(userName);
console.log(`${appName} is ready.`);
>>>>>>> 950ceacf6b12efae86d008b79d0c4a85af37c2f5
