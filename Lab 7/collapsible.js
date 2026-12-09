document.addEventListener("DOMContentLoaded", function () {
  const collapsibleButton = document.querySelector(".collapsible");
  const content = document.getElementById("section-content");

  // The CSS starts with display: none. Switch to block when the button opens it.
  collapsibleButton.addEventListener("click", function () {
    if (content.style.display === "block") {
      content.style.display = "none";
      collapsibleButton.setAttribute("aria-expanded", "false");
    } else {
      content.style.display = "block";
      collapsibleButton.setAttribute("aria-expanded", "true");
    }
  });
});
