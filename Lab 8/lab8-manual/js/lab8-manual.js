"use strict";

// Demonstrate Bootstrap validation without actually submitting any form data.
document.querySelectorAll("[data-demo-form]").forEach((form) => {
  const feedback = form.querySelector("[data-demo-result]") ||
    form.parentElement.querySelector("[data-inline-result]");

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    feedback.hidden = true;
    form.classList.add("was-validated");

    if (!form.checkValidity()) {
      form.querySelector(":invalid").focus();
      return;
    }

    form.reset();
    form.classList.remove("was-validated");
    feedback.textContent = "The demo form is valid. No data was sent.";
    feedback.hidden = false;
  });
});

// Close the demo navbar after a link is selected on a phone.
const firstMenu = document.getElementById("first-menu");
if (firstMenu) {
  firstMenu.querySelectorAll("a[href^='#']").forEach((link) => {
    link.addEventListener("click", () => {
      if (firstMenu.classList.contains("show")) {
        bootstrap.Collapse.getOrCreateInstance(firstMenu, { toggle: false }).hide();
      }
    });
  });
}
