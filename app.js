const appName = "My JavaScript App";
const userName = "Srikant";

function greet(name) {
  return `Welcome to ${appName}, ${name}!`;
}

console.log(greet(userName));
console.log("The app is ready.");

const visitButton = document.getElementById("visit-button");

visitButton.addEventListener("click", () => {
  alert("Thanks for visiting!");
});