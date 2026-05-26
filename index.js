/* =========================
   MOBILE MENU
========================= */

const hamburger =
document.getElementById("hamburger");

const mobileMenu =
document.getElementById("mobileMenu");

const closeMenu =
document.getElementById("closeMenu");

/* OPEN MENU */

hamburger.addEventListener(
"click",
()=>{

  mobileMenu.classList.add("active");

  hamburger.classList.add("hide");

});

/* CLOSE MENU */

closeMenu.addEventListener(
"click",
()=>{

  mobileMenu.classList.remove("active");

  hamburger.classList.remove("hide");

});

/* CLOSE MENU WHEN LINK CLICK */

const navLinks =
document.querySelectorAll("nav a");

navLinks.forEach((link)=>{

  link.addEventListener(
  "click",
  ()=>{

    mobileMenu.classList.remove("active");

    hamburger.classList.remove("hide");

  });

});

/* =========================
   PROJECT SLIDER
========================= */

const slider =
document.getElementById("projectSlider");

const nextBtn =
document.getElementById("nextBtn");

const prevBtn =
document.getElementById("prevBtn");

const projectCards =
document.querySelectorAll(".project-card");

let currentIndex = 0;

/* SHOW SLIDE */

function showSlide(index){

  if(index >= projectCards.length){

    currentIndex =
    projectCards.length - 1;

  }

  else if(index < 0){

    currentIndex = 0;

  }

  else{

    currentIndex = index;

  }

  slider.scrollTo({

    left:
    projectCards[currentIndex].offsetLeft,

    behavior:"smooth"

  });

}

/* NEXT BUTTON */

nextBtn.addEventListener(
"click",
()=>{

  if(currentIndex <
  projectCards.length - 1){

    showSlide(currentIndex + 1);

  }

});

/* PREVIOUS BUTTON */

prevBtn.addEventListener(
"click",
()=>{

  if(currentIndex > 0){

    showSlide(currentIndex - 1);

  }

});

/* =========================
   TOUCH SWIPE
========================= */

let touchStartX = 0;
let touchEndX = 0;

slider.addEventListener(
"touchstart",
(e)=>{

  touchStartX =
  e.changedTouches[0].screenX;

});

slider.addEventListener(
"touchend",
(e)=>{

  touchEndX =
  e.changedTouches[0].screenX;

  handleSwipe();

});

function handleSwipe(){

  /* NEXT */

  if(
    touchEndX <
    touchStartX - 50
  ){

    if(currentIndex <
    projectCards.length - 1){

      showSlide(currentIndex + 1);

    }

  }

  /* PREVIOUS */

  if(
    touchEndX >
    touchStartX + 50
  ){

    if(currentIndex > 0){

      showSlide(currentIndex - 1);

    }

  }

}

/* =========================
   AWARDS ANIMATION
========================= */

const awardCards =
document.querySelectorAll(".award-card");

const statNumbers =
document.querySelectorAll(".stat-box h2");

/* CARD REVEAL */

const cardObserver =
new IntersectionObserver((entries)=>{

  entries.forEach((entry,index)=>{

    if(entry.isIntersecting){

      setTimeout(()=>{

        entry.target.classList.add(
        "show-award"
        );

      }, index * 150);

    }

  });

},{
  threshold:0.2
});

awardCards.forEach((card)=>{

  cardObserver.observe(card);

});

/* COUNTER */

const speed = 200;

const animateCounter =
(counter)=>{

  const targetText =
  counter.innerText;

  const target =
  parseInt(
  targetText.replace(/\D/g,"")
  );

  const increment =
  target / speed;

  let count = 0;

  const updateCounter = ()=>{

    count += increment;

    if(count < target){

      if(targetText.includes("%")){

        counter.innerText =
        Math.ceil(count) + "%";

      }

      else{

        counter.innerText =
        Math.ceil(count) + "+";

      }

      requestAnimationFrame(
      updateCounter
      );

    }

    else{

      counter.innerText =
      targetText;

    }

  };

  updateCounter();

};

/* START COUNTER */

const statObserver =
new IntersectionObserver(
(entries,observer)=>{

  entries.forEach((entry)=>{

    if(entry.isIntersecting){

      animateCounter(
      entry.target
      );

      observer.unobserve(
      entry.target
      );

    }

  });

},{
  threshold:0.5
});

statNumbers.forEach((counter)=>{

  statObserver.observe(counter);

});

/* =========================
   AWARD TILT EFFECT
========================= */

awardCards.forEach((card)=>{

  card.addEventListener(
  "mousemove",
  (e)=>{

    const rect =
    card.getBoundingClientRect();

    const x =
    e.clientX - rect.left;

    const y =
    e.clientY - rect.top;

    const centerX =
    rect.width / 2;

    const centerY =
    rect.height / 2;

    const rotateX =
    ((y - centerY) / 18);

    const rotateY =
    ((centerX - x) / 18);

    card.style.transform = `
      perspective(1000px)
      rotateX(${rotateX}deg)
      rotateY(${rotateY}deg)
      translateY(-10px)
    `;

  });

  card.addEventListener(
  "mouseleave",
  ()=>{

    card.style.transform = `
      perspective(1000px)
      rotateX(0deg)
      rotateY(0deg)
      translateY(0px)
    `;

  });

});

/* =========================
   TESTIMONIAL SECTION
========================= */

const testimonialContainer =
document.querySelector(
".testimonial-container"
);

const testimonialCards =
document.querySelectorAll(
".testimonial-card"
);

/* DRAG SLIDER */

let isDown = false;
let startX;
let scrollLeft;

testimonialContainer.addEventListener(
"mousedown",
(e)=>{

  isDown = true;

  startX =
  e.pageX -
  testimonialContainer.offsetLeft;

  scrollLeft =
  testimonialContainer.scrollLeft;

});

testimonialContainer.addEventListener(
"mouseleave",
()=>{

  isDown = false;

});

testimonialContainer.addEventListener(
"mouseup",
()=>{

  isDown = false;

});

testimonialContainer.addEventListener(
"mousemove",
(e)=>{

  if(!isDown) return;

  e.preventDefault();

  const x =
  e.pageX -
  testimonialContainer.offsetLeft;

  const walk =
  (x - startX) * 2;

  testimonialContainer.scrollLeft =
  scrollLeft - walk;

});

/* AUTO ANIMATION */

testimonialCards.forEach(
(card,index)=>{

  card.style.animationDelay =
  `${index * 0.2}s`;

});

/* SCROLL REVEAL */

const revealElements =
document.querySelectorAll(
".testimonial-card, .testimonial-header"
);

window.addEventListener(
"scroll",
()=>{

  revealElements.forEach((el)=>{

    const windowHeight =
    window.innerHeight;

    const revealTop =
    el.getBoundingClientRect().top;

    if(revealTop <
    windowHeight - 100){

      el.classList.add("show");

    }

  });

});

/* HOVER GLOW EFFECT */

testimonialCards.forEach((card)=>{

  card.addEventListener(
  "mousemove",
  (e)=>{

    const rect =
    card.getBoundingClientRect();

    const x =
    e.clientX - rect.left;

    const y =
    e.clientY - rect.top;

    card.style.setProperty(
    "--x",
    `${x}px`
    );

    card.style.setProperty(
    "--y",
    `${y}px`
    );

  });

});

/* =========================
   BACKGROUND GLOW EFFECT
========================= */

const glowLeft =
document.querySelector(".glow-left");

const glowRight =
document.querySelector(".glow-right");

window.addEventListener(
"mousemove",
(e)=>{

  const x =
  e.clientX / window.innerWidth;

  const y =
  e.clientY / window.innerHeight;

  if(glowLeft){

    glowLeft.style.transform = `
      translate(${x * 20}px,
      ${y * 20}px)
    `;

  }

  if(glowRight){

    glowRight.style.transform = `
      translate(-${x * 20}px,
      -${y * 20}px)
    `;

  }

});


// =========================
// SIMPLE SCROLL ANIMATION
// =========================

const animatedElements = document.querySelectorAll(".animate");

window.addEventListener("scroll", () => {
  animatedElements.forEach((el) => {
    const elementTop = el.getBoundingClientRect().top;
    const windowHeight = window.innerHeight;

    if (elementTop < windowHeight - 100) {
      el.classList.add("show");
    }
  });
});

// =========================
// LOADER ANIMATION
// =========================

window.addEventListener("load", () => {

  const loader = document.querySelector(".loader");

  // LOADER DISAPPEAR

  setTimeout(() => {

    loader.style.opacity = "0";
    loader.style.visibility = "hidden";
    loader.style.transition = "all 1s ease";

    document.body.style.overflow = "auto";

  }, 1500);

});

// =========================
// DYNAMIC LOADING TEXT
// =========================

const loadingText = document.querySelector(".loading-content p");

const texts = [
  "Loading Experience...",
  "Preparing Content...",
  "Launching Website...",
  "Almost Ready..."
];

let index = 0;

setInterval(() => {

  index++;

  if(index >= texts.length){
    index = 0;
  }

  loadingText.style.opacity = "0";

  setTimeout(() => {

    loadingText.innerText = texts[index];

    loadingText.style.opacity = "1";

  }, 300);

}, 2000);

// =========================
// PARALLAX GLOW EFFECT
// =========================

document.addEventListener("mousemove", (e) => {

  const glow1 = document.querySelector(".glow1");
  const glow2 = document.querySelector(".glow2");

  let x = e.clientX / window.innerWidth;
  let y = e.clientY / window.innerHeight;

  glow1.style.transform =
  `translate(${x * 30}px, ${y * 30}px)`;

  glow2.style.transform =
  `translate(-${x * 30}px, -${y * 30}px)`;

});