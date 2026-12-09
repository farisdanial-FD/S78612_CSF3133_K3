const slides = document.querySelectorAll(".slide");
const slideCount = document.getElementById("slide-count");
const toggleButton = document.getElementById("toggle-slideshow");
let slideIndex = 0;
let timerId;

function showSlides() {
  slides.forEach((slide, index) => {
    slide.hidden = index !== slideIndex;
  });
  slideCount.textContent = `Image ${slideIndex + 1} of ${slides.length}`;
}

function scheduleNextSlide() {
  timerId = setTimeout(() => {
    slideIndex = (slideIndex + 1) % slides.length;
    showSlides();
    scheduleNextSlide();
  }, 3000);
}

// Start automatically. Pause cancels the pending change; Resume starts a new timer.
toggleButton.addEventListener("click", () => {
  if (timerId !== undefined) {
    clearTimeout(timerId);
    timerId = undefined;
    toggleButton.textContent = "Resume";
  } else {
    scheduleNextSlide();
    toggleButton.textContent = "Pause";
  }
});

showSlides();
scheduleNextSlide();
