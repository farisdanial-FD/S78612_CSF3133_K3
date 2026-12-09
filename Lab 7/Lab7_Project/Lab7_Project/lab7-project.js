// Side navigation: open the vertical menu on small screens and track the active section.
const sidebar = document.getElementById("side-panel");
const menuButton = document.getElementById("menu-toggle");
const navLinks = [...document.querySelectorAll(".site-nav a")];
const navSections = navLinks.map(link => document.querySelector(link.hash));
sidebar.classList.add("is-ready");

function setMenu(open) {
  sidebar.dataset.open = String(open);
  menuButton.setAttribute("aria-expanded", String(open));
  menuButton.textContent = open ? "Close" : "Menu";
}

menuButton.addEventListener("click", () => {
  setMenu(menuButton.getAttribute("aria-expanded") !== "true");
});
sidebar.querySelector(".brand").addEventListener("click", () => setMenu(false));

navLinks.forEach((link, index) => {
  link.addEventListener("click", () => {
    if (sidebar.dataset.open === "true") {
      setMenu(false);
      navSections[index].focus({ preventScroll: true });
    }
  });
});

sidebar.addEventListener("keydown", event => {
  if (event.key === "Escape" && sidebar.dataset.open === "true") {
    setMenu(false);
    menuButton.focus();
  }
});

function updateNavigation() {
  // Use the same reading line for the profile and FAQ when they share a row.
  const readingLine = Math.min(window.innerHeight * 0.35, 245);
  let active = navSections[0];
  for (const section of navSections) {
    const top = section.getBoundingClientRect().top;
    if (top > readingLine) continue;
    if (Math.abs(top - active.getBoundingClientRect().top) < 2 && active !== section) {
      if (location.hash === `#${section.id}`) active = section;
    } else {
      active = section;
    }
  }
  if (window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 3) {
    const destination = navSections.find(section => `#${section.id}` === location.hash);
    const rect = destination?.getBoundingClientRect();
    active = rect && rect.top >= 0 && rect.top < readingLine ? destination : navSections.at(-1);
  }
  navLinks.forEach(link => {
    if (link.hash === `#${active.id}`) link.setAttribute("aria-current", "location");
    else link.removeAttribute("aria-current");
  });
}

window.addEventListener("scroll", updateNavigation, { passive: true });
window.addEventListener("resize", updateNavigation);
window.addEventListener("hashchange", updateNavigation);
updateNavigation();

// Slideshow: advance automatically, with manual arrows, route selectors and pause.
const slides = [...document.querySelectorAll(".slide")];
const slideSelectors = [...document.querySelectorAll("[data-slide]")];
const slideCount = document.getElementById("slide-count");
const playButton = document.getElementById("toggle-carousel");
const motionPreference = window.matchMedia("(prefers-reduced-motion: reduce)");
const slideDelay = 5000;
let currentSlide = 0;
let playing = !motionPreference.matches;
let carouselTimer;

function renderSlide(index) {
  currentSlide = (index + slides.length) % slides.length;
  slides.forEach((slide, i) => { slide.hidden = i !== currentSlide; });
  slideSelectors.forEach((button, i) => {
    button.setAttribute("aria-pressed", String(i === currentSlide));
  });
  const position = String(currentSlide + 1).padStart(2, "0");
  const total = String(slides.length).padStart(2, "0");
  slideCount.textContent = `${position} / ${total}`;
}

function scheduleSlide() {
  clearTimeout(carouselTimer);
  if (playing) {
    carouselTimer = setTimeout(() => {
      renderSlide(currentSlide + 1);
      scheduleSlide();
    }, slideDelay);
  }
}

function changeSlide(index) {
  renderSlide(index);
  scheduleSlide();
}

function setPlaying(value) {
  playing = value;
  playButton.textContent = playing ? "Pause" : "Play";
  slideCount.setAttribute("aria-live", playing ? "off" : "polite");
  scheduleSlide();
}

document.getElementById("prev-slide").addEventListener("click", () => changeSlide(currentSlide - 1));
document.getElementById("next-slide").addEventListener("click", () => changeSlide(currentSlide + 1));
playButton.addEventListener("click", () => setPlaying(!playing));
slideSelectors.forEach(button => {
  button.addEventListener("click", () => changeSlide(Number(button.dataset.slide)));
});
motionPreference.addEventListener("change", event => {
  if (event.matches) setPlaying(false);
});
renderSlide(0);
setPlaying(playing);

// Progress bar: count checked tasks and position the green fill accordingly.
const tasks = [...document.querySelectorAll(".task")];
const fill = document.getElementById("trip-fill");
const progress = document.getElementById("trip-progress");
const percentLabel = document.getElementById("trip-percent");
const tripStatus = document.getElementById("trip-status");

function updateTripProgress() {
  const checked = tasks.filter(task => task.checked).length;
  const percent = Math.round(checked / tasks.length * 100);
  fill.style.width = `${percent}%`;
  progress.setAttribute("aria-valuenow", String(percent));
  percentLabel.textContent = `${percent}%`;
  tripStatus.textContent = `${checked} of ${tasks.length} tasks complete`;
}

tasks.forEach(task => task.addEventListener("change", updateTripProgress));
document.getElementById("reset-checklist").addEventListener("click", () => {
  tasks.forEach(task => { task.checked = false; });
  updateTripProgress();
});
updateTripProgress();

// FAQ: keep each button's state in sync with its own answer.
document.querySelectorAll(".faq-toggle").forEach(button => {
  const answer = document.getElementById(button.getAttribute("aria-controls"));
  button.addEventListener("click", () => {
    const expanded = button.getAttribute("aria-expanded") === "true";
    button.setAttribute("aria-expanded", String(!expanded));
    answer.hidden = expanded;
  });
});

// The practice form checks input locally, without saving or sending it.
const signup = document.getElementById("signup-form");
const signupName = document.getElementById("signup-name");
const signupStatus = document.getElementById("signup-status");
signup.addEventListener("submit", event => {
  event.preventDefault();
  if (signupName.value.trim() === "") {
    signupStatus.textContent = "Enter a sample name to continue.";
    signupName.focus();
    return;
  }
  signup.reset();
  signupStatus.textContent = "Demo sign-up complete. Nothing was sent.";
});
signup.addEventListener("input", () => { signupStatus.textContent = ""; });
