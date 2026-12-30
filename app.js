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
