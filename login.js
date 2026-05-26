// ==========================
// SWITCH FORMS
// ==========================
function showForm(id) {
  document.querySelectorAll(".form").forEach(f => f.classList.remove("active"));
  document.getElementById(id).classList.add("active");

  document.querySelectorAll(".tabs button").forEach(b => b.classList.remove("active"));
  event.target.classList.add("active");
}

// ==========================
// MESSAGE POPUP
// ==========================
function showMessage(msg, color = "#ff5a1f") {
  const toast = document.createElement("div");
  toast.innerText = msg;

  toast.style.position = "fixed";
  toast.style.bottom = "20px";
  toast.style.left = "50%";
  toast.style.transform = "translateX(-50%)";
  toast.style.background = color;
  toast.style.color = "#000";
  toast.style.padding = "12px 20px";
  toast.style.borderRadius = "8px";
  toast.style.fontWeight = "bold";
  toast.style.zIndex = "9999";
  toast.style.animation = "fadeInOut 2.5s ease";

  document.body.appendChild(toast);

  setTimeout(() => toast.remove(), 2500);
}

// animation
const style = document.createElement("style");
style.innerHTML = `
@keyframes fadeInOut {
  0% { opacity: 0; transform: translate(-50%, 20px); }
  10% { opacity: 1; transform: translate(-50%, 0); }
  90% { opacity: 1; }
  100% { opacity: 0; transform: translate(-50%, 20px); }
}
`;
document.head.appendChild(style);

// ==========================
// VALIDATION FUNCTIONS
// ==========================
function isValidName(name) {
  return /^[A-Za-z ]+$/.test(name);
}

function isValidEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

// ==========================
// SIGNUP VALIDATION (NO SAVE)
// ==========================
document.querySelector("#signup .btn").addEventListener("click", function () {
  const name = document.querySelector("#signup input[type='text']").value.trim();
  const email = document.querySelector("#signup input[type='email']").value.trim();
  const role = document.querySelector("#signup select").value;
  const pass = document.getElementById("signupPass").value;
  const confirm = document.getElementById("confirmPass").value;

  // empty check
  if (!name || !email || !pass || !confirm || role === "Select Role") {
    showMessage("⚠ Please fill all fields");
    return;
  }

  // name check
  if (!isValidName(name)) {
    showMessage("⚠ Name must contain only alphabets");
    return;
  }

  // email check
  if (!isValidEmail(email)) {
    showMessage("⚠ Invalid email format");
    return;
  }

  // password match
  if (pass !== confirm) {
    showMessage("⚠ Passwords do not match");
    return;
  }

  showMessage("✅ Signup successful! Please login", "#00ff88");

  setTimeout(() => {
    showForm("login");
  }, 1000);
});

// ==========================
// LOGIN VALIDATION + REDIRECT
// ==========================
document.querySelector("#login .btn").addEventListener("click", function () {
  const email = document.querySelector("#login input[type='email']").value.trim();
  const role = document.querySelector("#login select").value;
  const pass = document.getElementById("loginPass").value;

  if (!email || !pass || role === "Select Role") {
    showMessage("⚠ Please fill all fields");
    return;
  }

  if (!isValidEmail(email)) {
    showMessage("⚠ Invalid email format");
    return;
  }

  if (role !== "Admin" && role !== "Client") {
    showMessage("⚠ Please select valid role");
    return;
  }

  // SUCCESS LOGIN
  // SUCCESS LOGIN
showMessage("✅ Login successful", "#00ff88");

// store user data
localStorage.setItem("userEmail", email);
localStorage.setItem("userRole", role);

setTimeout(() => {
  if (role === "Admin") {
    window.location.href = "admin.html";
  } else {
    window.location.href = "client.html";
  }
}, 1000);
});

function togglePass(id, icon) {
  const input = document.getElementById(id);

  if (input.type === "password") {
    input.type = "text";
    icon.classList.remove("fa-eye");
    icon.classList.add("fa-eye-slash");
  } else {
    input.type = "password";
    icon.classList.remove("fa-eye-slash");
    icon.classList.add("fa-eye");
  }
}