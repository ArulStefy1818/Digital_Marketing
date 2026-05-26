document.addEventListener("DOMContentLoaded", () => {
  const email = localStorage.getItem("userEmail");

  if (email) {
    document.getElementById("userEmail").innerText = email;
  } else {
    document.getElementById("userEmail").innerText = "Guest";
  }
});

// =========================
// SELECT ELEMENTS
// =========================
const tableBody = document.querySelector(".user-table tbody");
const searchInput = document.querySelector(".user-actions input");
const addBtn = document.querySelector(".add-btn");

// =========================
// ADD USER
// =========================
addBtn.addEventListener("click", () => {
  const name = prompt("Enter User Name:");
  if (!name) return;

  const email = prompt("Enter Email:");
  if (!email) return;

  const role = prompt("Enter Role (Admin / Client):", "Client");
  if (!role) return;

  const id = "#" + Math.floor(Math.random() * 900 + 100);

  const row = document.createElement("tr");

  row.innerHTML = `
    <td>${id}</td>
    <td>${name}</td>
    <td>${email}</td>
    <td>${role}</td>
    <td><span class="status active">Active</span></td>
    <td>
      <button class="edit"><i class="fa-solid fa-pen"></i></button>
      <button class="delete"><i class="fa-solid fa-trash"></i></button>
    </td>
  `;

  tableBody.appendChild(row);

  attachRowEvents(row);
});

// =========================
// EDIT + DELETE EVENTS
// =========================
function attachRowEvents(row) {
  const editBtn = row.querySelector(".edit");
  const deleteBtn = row.querySelector(".delete");

  // EDIT USER
  editBtn.addEventListener("click", () => {
    const nameCell = row.children[1];
    const emailCell = row.children[2];
    const roleCell = row.children[3];

    const newName = prompt("Edit Name:", nameCell.textContent);
    const newEmail = prompt("Edit Email:", emailCell.textContent);
    const newRole = prompt("Edit Role:", roleCell.textContent);

    if (newName) nameCell.textContent = newName;
    if (newEmail) emailCell.textContent = newEmail;
    if (newRole) roleCell.textContent = newRole;
  });

  // DELETE USER
  deleteBtn.addEventListener("click", () => {
    const confirmDelete = confirm("Are you sure you want to delete this user?");
    if (confirmDelete) {
      row.style.transform = "scale(0.8)";
      row.style.opacity = "0";
      setTimeout(() => row.remove(), 300);
    }
  });
}

// Attach existing rows
document.querySelectorAll(".user-table tbody tr")
  .forEach(attachRowEvents);

// =========================
// SEARCH FUNCTION
// =========================
searchInput.addEventListener("input", (e) => {
  const value = e.target.value.toLowerCase();
  const rows = tableBody.querySelectorAll("tr");

  rows.forEach(row => {
    const name = row.children[1].textContent.toLowerCase();
    const email = row.children[2].textContent.toLowerCase();
    const role = row.children[3].textContent.toLowerCase();

    if (
      name.includes(value) ||
      email.includes(value) ||
      role.includes(value)
    ) {
      row.style.display = "";
    } else {
      row.style.display = "none";
    }
  });
});

function sendMessage() {
  const input = document.getElementById("messageInput");
  const chatBox = document.getElementById("chatBox");

  const text = input.value.trim();

  if (text === "") return;

  // USER MESSAGE
  const userMsg = document.createElement("div");
  userMsg.classList.add("msg", "user");
  userMsg.innerText = text;
  chatBox.appendChild(userMsg);

  input.value = "";
  chatBox.scrollTop = chatBox.scrollHeight;

  // BOT REPLY (demo)
  setTimeout(() => {
    const botMsg = document.createElement("div");
    botMsg.classList.add("msg", "bot");

    botMsg.innerText = getBotReply(text);

    chatBox.appendChild(botMsg);
    chatBox.scrollTop = chatBox.scrollHeight;
  }, 800);
}

// SIMPLE BOT LOGIC
function getBotReply(msg) {
  msg = msg.toLowerCase();

  if (msg.includes("hello")) return "Hello Admin 👋";
  if (msg.includes("users")) return "You can manage users in the Users section.";
  if (msg.includes("report")) return "Reports are available in Analytics page.";
  if (msg.includes("help")) return "How can I assist you today?";
  
  return "I am your admin assistant 🤖";
}

// ENTER KEY SUPPORT
document.getElementById("messageInput")
.addEventListener("keypress", function(e) {
  if (e.key === "Enter") {
    sendMessage();
  }
});

function saveSettings() {
  const name = document.getElementById("name");
  const email = document.getElementById("email");
  const phone = document.getElementById("phone");

  const nameVal = name.value.trim();
  const emailVal = email.value.trim();
  const phoneVal = phone.value.trim();

  // Empty check
  if (!nameVal || !emailVal || !phoneVal) {
    alert("All fields are required");
    return;
  }

  // Name validation (only letters)
  const nameRegex = /^[A-Za-z\s]+$/;
  if (!nameRegex.test(nameVal)) {
    alert("Name must contain only alphabets");
    return;
  }

  // Email validation
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(emailVal)) {
    alert("Enter valid email");
    return;
  }

  // Phone validation (10 digits)
  const phoneRegex = /^[0-9]{10}$/;
  if (!phoneRegex.test(phoneVal)) {
    alert("Enter valid 10-digit phone number");
    return;
  }

  // =========================
  // SUCCESS
  // =========================
  alert("Settings saved successfully!");

  // CLEAR FORM AFTER SAVE
  name.value = "";
  email.value = "";
  phone.value = "";
}