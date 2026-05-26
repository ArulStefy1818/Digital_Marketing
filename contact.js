// ================= CONTACT FORM VALIDATION =================

const contactForm = document.querySelector(".contact-form");

const nameInput = document.querySelector(".name-input");
const emailInput = document.querySelector(".email-input");
const phoneInput = document.querySelector(".phone-input");
const subjectInput = document.querySelector(".subject-input");
const messageInput = document.querySelector(".message-input");

const formMessage = document.querySelector(".form-message");

// FORM SUBMIT
contactForm.addEventListener("submit", function(e) {

  e.preventDefault();

  // VALUES
  const name = nameInput.value.trim();
  const email = emailInput.value.trim();
  const phone = phoneInput.value.trim();
  const subject = subjectInput.value.trim();
  const message = messageInput.value.trim();

  // PATTERNS
  const namePattern = /^[A-Za-z\s]+$/;
  const emailPattern = /^[^ ]+@[^ ]+\.[a-z]{2,3}$/;
  const phonePattern = /^[0-9]{10}$/;

  // EMPTY CHECK
  if (
    name === "" ||
    email === "" ||
    phone === "" ||
    subject === "" ||
    message === ""
  ) {

    formMessage.style.display = "block";
    formMessage.style.color = "#ff4d4d";
    formMessage.innerHTML = "Please fill all fields.";

    return;
  }

  // NAME VALIDATION
  if (!name.match(namePattern)) {

    formMessage.style.display = "block";
    formMessage.style.color = "#ff4d4d";
    formMessage.innerHTML = "Name should contain alphabets only.";

    return;
  }

  // EMAIL VALIDATION
  if (!email.match(emailPattern)) {

    formMessage.style.display = "block";
    formMessage.style.color = "#ff4d4d";
    formMessage.innerHTML = "Please enter a valid email address.";

    return;
  }

  // PHONE VALIDATION
  if (!phone.match(phonePattern)) {

    formMessage.style.display = "block";
    formMessage.style.color = "#ff4d4d";
    formMessage.innerHTML = "Phone number must contain exactly 10 digits.";

    return;
  }

  // SUCCESS MESSAGE
  formMessage.style.display = "block";
  formMessage.style.color = "#00ff99";
  formMessage.innerHTML = "Message sent successfully!";

  // RESET FORM
  contactForm.reset();

  // REDIRECT
  setTimeout(() => {

    window.location.href = "404.html";

  }, 2000);

});