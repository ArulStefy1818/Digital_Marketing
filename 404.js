function goBack() {
  window.history.back();
}

/* Optional: simple animation effect for 404 text */
const title = document.querySelector("h1");

if (title) {
  setInterval(() => {
    title.style.opacity = "0.4";

    setTimeout(() => {
      title.style.opacity = "1";
    }, 200);
  }, 1000);
}