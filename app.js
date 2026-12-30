const drawer = document.querySelector("#assistant-drawer");
const overlay = document.querySelector("#drawer-overlay");
const chatMessages = document.querySelector("#chat-messages");
const chatInput = document.querySelector("#chat-input");
const chatForm = document.querySelector("#chat-form");
const assistantTriggers = document.querySelectorAll('[aria-controls="assistant-drawer"]');
let assistantTrigger;

function openAssistant(event) {
  assistantTrigger = event.currentTarget;
  drawer.classList.add("open");
  overlay.classList.add("open");
  drawer.setAttribute("aria-hidden", "false");
  assistantTriggers.forEach((trigger) => trigger.setAttribute("aria-expanded", "true"));
  setTimeout(() => {
    if (drawer.classList.contains("open")) chatInput.focus();
  }, 250);
}

function closeAssistant() {
  drawer.classList.remove("open");
  overlay.classList.remove("open");
  assistantTriggers.forEach((trigger) => trigger.setAttribute("aria-expanded", "false"));
  if (assistantTrigger) assistantTrigger.focus();
  drawer.setAttribute("aria-hidden", "true");
}

document.querySelector("#open-assistant").addEventListener("click", openAssistant);
document.querySelector("#floating-assistant").addEventListener("click", openAssistant);
document.querySelector("#close-assistant").addEventListener("click", closeAssistant);
overlay.addEventListener("click", closeAssistant);
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && drawer.classList.contains("open")) {
    closeAssistant();
  }
});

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

const surpriseLink = document.querySelector("#surprise-link");
const surpriseDialog = document.querySelector("#surprise-dialog");
const surpriseClose = document.querySelector("#surprise-close");
const surpriseLock = document.querySelector("#surprise-lock");
const surpriseUnlockForm = document.querySelector("#surprise-unlock-form");
const surprisePassword = document.querySelector("#surprise-password");
const surpriseError = document.querySelector("#surprise-error");
const surpriseReveal = document.querySelector("#surprise-reveal");
const demoSurpriseCode = "cyberguys-demo";

function resetSurpriseLock() {
  surpriseUnlockForm.reset();
  surpriseError.textContent = "";
  surpriseLock.hidden = false;
  surpriseReveal.hidden = true;
}

surpriseLink.addEventListener("click", (event) => {
  event.preventDefault();
  resetSurpriseLock();
  surpriseDialog.showModal();
  surprisePassword.focus();
});

surpriseUnlockForm.addEventListener("submit", (event) => {
  event.preventDefault();
  if (surprisePassword.value === demoSurpriseCode) {
    surpriseLock.hidden = true;
    surpriseReveal.hidden = false;
    surpriseClose.focus();
    return;
  }
  surpriseError.textContent = "That code didn’t match. Try again.";
  surprisePassword.value = "";
  surprisePassword.focus();
});

surpriseClose.addEventListener("click", () => {
  surpriseDialog.close();
});

surpriseDialog.addEventListener("close", resetSurpriseLock);

surpriseDialog.addEventListener("click", (event) => {
  if (event.target === surpriseDialog) {
    surpriseDialog.close();
  }
});
