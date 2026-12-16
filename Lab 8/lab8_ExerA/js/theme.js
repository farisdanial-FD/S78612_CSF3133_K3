"use strict";

// Custom behaviour 1: set the copyright year without editing the HTML.
document.getElementById("footer-year").textContent = new Date().getFullYear();

// Custom behaviours 2 and 3: close the phone menu on a tap and follow the active section.
const navbar = document.getElementById("permai-nav");
const menu = document.getElementById("permai-menu");
const navLinks = Array.from(menu.querySelectorAll(".nav-link"));
const sections = navLinks.map((link) => document.querySelector(link.getAttribute("href")));
const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

function updateNavigation() {
  let current = sections[0];
  const threshold = navbar.getBoundingClientRect().bottom + 44;
  sections.forEach((section) => {
    if (section.getBoundingClientRect().top <= threshold) current = section;
  });
  if (window.scrollY > 0 && Math.ceil(window.scrollY + window.innerHeight) >= document.documentElement.scrollHeight) {
    current = sections[sections.length - 1];
  }
  navLinks.forEach((link) => {
    const active = link.getAttribute("href") === `#${current.id}`;
    link.classList.toggle("active", active);
    if (active) link.setAttribute("aria-current", "location");
    else link.removeAttribute("aria-current");
  });
}

function goToSection(hash) {
  const target = document.querySelector(hash);
  function jump() {
    if (location.hash !== hash) location.hash = hash;
    else target.scrollIntoView();
    target.focus({ preventScroll: true });
  }

  if (window.innerWidth < 992 && menu.classList.contains("show")) {
    menu.addEventListener("hidden.bs.collapse", jump, { once: true });
    bootstrap.Collapse.getOrCreateInstance(menu, { toggle: false }).hide();
  } else {
    jump();
  }
}

navbar.querySelectorAll("a[href^='#']").forEach((link) => {
  link.addEventListener("click", (event) => {
    if (window.innerWidth < 992 && menu.classList.contains("show")) {
      event.preventDefault();
      goToSection(link.hash);
    }
  });
});
window.addEventListener("scroll", updateNavigation, { passive: true });
window.addEventListener("resize", updateNavigation);
updateNavigation();

// The Bootstrap carousel starts automatically; a separate control can pause it.
const carouselElement = document.getElementById("permai-carousel");
// Manage the timer here so the arrow and indicator controls respect Pause.
const carousel = bootstrap.Carousel.getOrCreateInstance(carouselElement, { ride: false });
const pauseButton = document.getElementById("carousel-pause");
let playing = false;

function setCarouselPlaying(shouldPlay) {
  playing = shouldPlay;
  if (playing) carousel.cycle();
  else carousel.pause();
  pauseButton.textContent = playing ? "Pause" : "Play";
}

pauseButton.addEventListener("click", () => setCarouselPlaying(!playing));
setCarouselPlaying(carouselElement.dataset.bsRide === "carousel" && !reducedMotion.matches);

// Room links prefill the room type and update its guest limit.
const form = document.getElementById("booking-form");
const fullName = document.getElementById("booking-name");
const room = document.getElementById("booking-room");
const guests = document.getElementById("booking-guests");
const guestFeedback = document.getElementById("booking-guests-error");
const checkIn = document.getElementById("booking-date");
const success = document.getElementById("booking-success");
const today = new Date();
const month = String(today.getMonth() + 1).padStart(2, "0");
const day = String(today.getDate()).padStart(2, "0");
checkIn.min = `${today.getFullYear()}-${month}-${day}`;

function updateGuestLimit() {
  const limit = room.selectedOptions[0].dataset.capacity || "5";
  guests.max = limit;
  guestFeedback.textContent = `Enter a number from 1 to ${limit}.`;
}

room.addEventListener("change", updateGuestLimit);
document.querySelectorAll("[data-room]").forEach((link) => {
  link.addEventListener("click", () => {
    room.value = link.dataset.room;
    updateGuestLimit();
    success.hidden = true;
  });
});

const offer = document.getElementById("permai-offer");
document.getElementById("offer-enquire").addEventListener("click", () => {
  offer.addEventListener("hidden.bs.modal", () => {
    room.value = "deluxe";
    updateGuestLimit();
    success.hidden = true;
    goToSection("#contact");
  }, { once: true });
});

// Use browser validity with Bootstrap feedback. No sample data leaves this page.
fullName.addEventListener("input", () => {
  fullName.setCustomValidity(fullName.value.trim() ? "" : "Enter your name.");
});
form.addEventListener("submit", (event) => {
  event.preventDefault();
  success.hidden = true;
  fullName.setCustomValidity(fullName.value.trim() ? "" : "Enter your name.");
  form.classList.add("was-validated");
  if (!form.checkValidity()) {
    form.querySelector(":invalid").focus();
    return;
  }

  success.textContent = `Demo enquiry ready for ${room.selectedOptions[0].textContent}. No booking was made and no details were sent.`;
  form.reset();
  form.classList.remove("was-validated");
  updateGuestLimit();
  success.hidden = false;
  success.focus();
});
