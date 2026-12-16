"use strict";

// All four pages use the same script and footer.
document.querySelectorAll("[data-year]").forEach((element) => {
  element.textContent = new Date().getFullYear();
});

const enquiryForm = document.getElementById("ft-contact-form");
if (enquiryForm) {
  const name = document.getElementById("ft-name");
  const message = document.getElementById("ft-message");
  const service = document.getElementById("ft-service");
  const success = document.getElementById("ft-success");

  // The Services page links here with a valid service key, for example ?service=cloud.
  const requestedService = new URLSearchParams(location.search).get("service");
  if (Array.from(service.options).some((option) => option.value === requestedService)) {
    service.value = requestedService;
  }

  // Treat a field containing only spaces as empty.
  function checkTextFields() {
    name.setCustomValidity(name.value.trim() ? "" : "Enter your name.");
    message.setCustomValidity(message.value.trim() ? "" : "Enter a message.");
  }

  enquiryForm.addEventListener("input", () => {
    success.hidden = true;
    checkTextFields();
  });
  enquiryForm.addEventListener("submit", (event) => {
    event.preventDefault();
    success.hidden = true;
    checkTextFields();
    enquiryForm.classList.add("was-validated");

    if (!enquiryForm.checkValidity()) {
      enquiryForm.querySelector(":invalid").focus();
      return;
    }

    enquiryForm.reset();
    name.setCustomValidity("");
    message.setCustomValidity("");
    enquiryForm.classList.remove("was-validated");
    success.textContent = "Demo enquiry accepted. No information was sent.";
    success.hidden = false;
  });
}
