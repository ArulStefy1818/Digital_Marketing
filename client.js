const emailBox = document.getElementById("clientEmail");

const email = localStorage.getItem("userEmail");

if (emailBox) {
  emailBox.textContent = email ? email : "client@stackly.com";
}

// =========================
// MESSAGE CHAT SYSTEM
// =========================

const input = document.querySelector(".chat-input input");
const sendBtn = document.querySelector(".chat-input button");
const chatBody = document.querySelector(".chat-body");

// Send message function
function sendMessage() {
  const text = input.value.trim();

  if (text === "") return;

  // Create user message bubble
  const msg = document.createElement("div");
  msg.classList.add("msg", "sent");
  msg.innerText = text;

  chatBody.appendChild(msg);

  input.value = "";

  scrollBottom();

  // Auto reply (demo)
  setTimeout(() => {
    botReply(text);
  }, 800);
}

// Bot reply function (demo purpose)
function botReply(userText) {
  const reply = document.createElement("div");
  reply.classList.add("msg", "received");

  if (userText.toLowerCase().includes("hello")) {
    reply.innerText = "Hello 👋 How can I help you?";
  } 
  else if (userText.toLowerCase().includes("seo")) {
    reply.innerText = "Our SEO team will analyze your website soon 🚀";
  } 
  else if (userText.toLowerCase().includes("help")) {
    reply.innerText = "Sure 👍 Please tell your issue in detail.";
  } 
  else {
    reply.innerText = "Thanks for your message 👍 Our team will reply soon.";
  }

  chatBody.appendChild(reply);

  scrollBottom();
}

// Scroll chat to bottom
function scrollBottom() {
  chatBody.scrollTop = chatBody.scrollHeight;
}

// Send button click
sendBtn.addEventListener("click", sendMessage);

// Enter key send
input.addEventListener("keypress", function (e) {
  if (e.key === "Enter") {
    sendMessage();
  }
});