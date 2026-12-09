"use strict";

// Select the four required fields and the elements that show their progress.
const form = document.getElementById("membership-form");
const fields = Array.from(form.querySelectorAll("[required]"));
const meter = document.getElementById("form-meter");
const fill = document.getElementById("form-fill");
const percentText = document.getElementById("form-percent");
const readyMessage = document.getElementById("ready-message");
const formStatus = document.getElementById("form-status");

// Count the fields again on every edit so removing a value also removes 25%.
function updateProgress() {
  const completed = fields.filter((field) => field.value.trim() !== "").length;
  const percent = completed * 25;
  fill.style.width = `${percent}%`;
  meter.setAttribute("aria-valuenow", String(percent));
  percentText.textContent = `${percent}%`;

  const message = percent === 100 ? "Ready to submit!" : "";
  if (readyMessage.textContent !== message) {
    readyMessage.textContent = message;
  }
  return percent;
}

function handleEdit() {
  formStatus.textContent = "";
  updateProgress();
}

form.addEventListener("input", handleEdit);
form.addEventListener("change", handleEdit);

// The browser clears the fields after the reset event; update on the next frame.
form.addEventListener("reset", () => requestAnimationFrame(handleEdit));

// Keep the demonstration local. The browser checks required fields and email.
form.addEventListener("submit", (event) => {
  event.preventDefault();
  if (updateProgress() !== 100) {
    formStatus.textContent = "Please fill in all four fields.";
    const emptyField = fields.find((field) => field.value.trim() === "");
    emptyField.focus();
    return;
  }
  formStatus.textContent = "Demo sign-up complete. No information was sent.";
});

// Refresh values that the browser may restore when returning to this page.
window.addEventListener("pageshow", updateProgress);
updateProgress();
