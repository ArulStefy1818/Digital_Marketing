const subscribeBtn = document.querySelector(".newsletter-form button");
const emailInput = document.querySelector(".newsletter-form input");

// MESSAGE FUNCTION
function showMessage(text, color = "#ff5a1f") {

  const msg = document.createElement("p");

  msg.innerText = text;
  msg.style.color = color;
  msg.style.marginTop = "15px";
  msg.style.fontWeight = "600";
  msg.style.fontSize = "15px";

  // REMOVE OLD MESSAGE
  const oldMsg = document.querySelector(".form-message");
  if(oldMsg) {
    oldMsg.remove();
  }

  msg.classList.add("form-message");

  document.querySelector(".newsletter-form").appendChild(msg);

  // AUTO REMOVE
  setTimeout(() => {
    msg.remove();
  }, 2500);
}

// SUBSCRIBE BUTTON
subscribeBtn.addEventListener("click", function(e){

  e.preventDefault();

  const email = emailInput.value.trim();

  // EMPTY CHECK
  if(email === "") {
    showMessage("Please enter your email");
    return;
  }

  // EMAIL VALIDATION
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  if(!emailPattern.test(email)) {
    showMessage("Invalid email format");
    return;
  }

  // SUCCESS
  showMessage("Subscription Successful", "#00c853");

  // CLEAR INPUT
  emailInput.value = "";

  // REDIRECT
  setTimeout(() => {
    window.location.href = "404.html";
  }, 1200);

});