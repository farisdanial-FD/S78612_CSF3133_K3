"use strict";

// Slideshow: count from zero and pass the function itself to the timer.
const slides = document.querySelectorAll(".slide");
const slideCount = document.getElementById("slide-count");
const pauseButton = document.getElementById("toggle-slideshow");
const motionPreference = window.matchMedia("(prefers-reduced-motion: reduce)");
let slideIndex = 0;
let slideTimer;
let playing = !motionPreference.matches;

function showSlide(index) {
  slideIndex = (index + slides.length) % slides.length;

  slides.forEach((slide, position) => {
    slide.classList.toggle("is-active", position === slideIndex);
  });

  const shown = String(slideIndex + 1).padStart(2, "0");
  const total = String(slides.length).padStart(2, "0");
  slideCount.textContent = `${shown} / ${total}`;
}

function showSlides() {
  showSlide(slideIndex + 1);
  slideTimer = setTimeout(showSlides, 3000);
}

function restartTimer() {
  clearTimeout(slideTimer);
  if (playing) {
    slideTimer = setTimeout(showSlides, 3000);
  }
  pauseButton.textContent = playing ? "Pause" : "Play";
}

// Arrow clicks start a fresh three-second wait when the slideshow is playing.
document.getElementById("previous-slide").addEventListener("click", () => {
  showSlide(slideIndex - 1);
  restartTimer();
});
document.getElementById("next-slide").addEventListener("click", () => {
  showSlide(slideIndex + 1);
  restartTimer();
});
pauseButton.addEventListener("click", () => {
  playing = !playing;
  restartTimer();
});
showSlide(0);
restartTimer();

// Registration meter: keep the text, fill, and accessible value in sync.
const joinButton = document.getElementById("join");
const resetButton = document.getElementById("reset");
const meter = document.getElementById("registration-meter");
const fill = document.getElementById("registration-fill");
const percentText = document.getElementById("registration-percent");
const status = document.getElementById("registration-status");
let progress = 0;

function updateRegistration() {
  const isFull = progress === 100;
  fill.style.width = `${progress}%`;
  percentText.textContent = `${progress}%`;
  meter.setAttribute("aria-valuenow", String(progress));
  status.textContent = isFull ? "Registration full!" : `${progress / 10} of 10 spots filled.`;
  status.classList.toggle("is-full", isFull);
  joinButton.disabled = isFull;
}

joinButton.addEventListener("click", () => {
  progress = Math.min(progress + 10, 100);
  updateRegistration();
  if (joinButton.disabled) {
    resetButton.focus();
  }
});
resetButton.addEventListener("click", () => {
  progress = 0;
  updateRegistration();
});
updateRegistration();

// FAQ: each button changes only the answer named by its aria-controls.
const faqButtons = document.querySelectorAll(".collapsible");
faqButtons.forEach((button) => {
  const answer = document.getElementById(button.getAttribute("aria-controls"));
  button.addEventListener("click", () => {
    const willOpen = answer.hidden;
    answer.hidden = !willOpen;
    button.setAttribute("aria-expanded", String(willOpen));
  });
});
