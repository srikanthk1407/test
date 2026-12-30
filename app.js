const drawer = document.querySelector("#assistant-drawer");
const overlay = document.querySelector("#drawer-overlay");
const chatMessages = document.querySelector("#chat-messages");
const chatInput = document.querySelector("#chat-input");
const chatForm = document.querySelector("#chat-form");

function openAssistant() {
  drawer.classList.add("open");
  overlay.classList.add("open");
  drawer.setAttribute("aria-hidden", "false");
  setTimeout(() => chatInput.focus(), 250);
}

function closeAssistant() {
  drawer.classList.remove("open");
  overlay.classList.remove("open");
  drawer.setAttribute("aria-hidden", "true");
}

document.querySelector("#open-assistant").addEventListener("click", openAssistant);
document.querySelector("#floating-assistant").addEventListener("click", openAssistant);
document.querySelector("#close-assistant").addEventListener("click", closeAssistant);
overlay.addEventListener("click", closeAssistant);

document.querySelector("#contact-form").addEventListener("submit", (event) => {
  event.preventDefault();
  document.querySelector("#form-message").textContent = "Thanks! Your request has been received.";
  event.currentTarget.reset();
});

function addChatMessage(text, role) {
  const message = document.createElement("div");
  message.className = `chat-message ${role}`;
  message.textContent = text;
  chatMessages.appendChild(message);
  chatMessages.scrollTop = chatMessages.scrollHeight;
}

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

function assistantReply(message) {
  const text = message.toLowerCase();
  if (text.includes("slow") || text.includes("freeze") || text.includes("crash")) {
    return "A slow computer can be caused by low storage, too many startup apps, malware, or aging hardware. Start by restarting, checking free storage, and running a security scan.";
  }
  if (text.includes("wifi") || text.includes("wi-fi") || text.includes("internet")) {
    return "For dropping Wi-Fi, restart the router, move it away from walls or electronics, check for service outages, and test one device near the router. If only one device has problems, the device settings may need repair.";
  }
  if (text.includes("hack") || text.includes("hacked") || text.includes("security") || text.includes("virus")) {
    return "If you think an account or device was compromised, disconnect from the internet, change passwords from a clean device, enable two-factor authentication, and run a full security scan.";
  }
  if (text.includes("monthly") || text.includes("office") || text.includes("business") || text.includes("support")) {
    return "Monthly business support can include updates, monitoring, backup checks, security reviews, and a person to call when something breaks. A consultation can clarify the right plan.";
  }
  if (text.includes("hello") || text.includes("hi") || text.includes("hey")) {
    return "Hello! What tech problem can I help you with?";
  }
  if (text.includes("price") || text.includes("cost") || text.includes("quote")) {
    return "Pricing depends on the problem and the time required. The contact form can request a free consultation, after which you receive a clear quote before work starts.";
  }
  return "I’m a local demo assistant. I can help with slow computers, Wi-Fi problems, security concerns, monthly business support, and quotes. Please describe your issue in more detail.";
}

function sendChat(message) {
  const text = message.trim();
  if (!text) return;
  addChatMessage(text, "user");
  chatInput.value = "";
  setTimeout(() => addChatMessage(assistantReply(text), "bot"), 450);
}

chatForm.addEventListener("submit", (event) => {
  event.preventDefault();
  sendChat(chatInput.value);
});

document.querySelectorAll(".quick-prompts button").forEach((button) => {
  button.addEventListener("click", () => sendChat(button.dataset.prompt));
});
