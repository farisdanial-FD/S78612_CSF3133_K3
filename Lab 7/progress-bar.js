const progressBar = document.getElementById("progress-bar");
const progressTrack = document.getElementById("progress-track");
const progressValue = document.getElementById("progress-value");
const increaseButton = document.getElementById("increase-progress");
const resetButton = document.getElementById("reset-progress");
let progress = 0;

function updateProgress() {
  progressBar.style.width = `${progress}%`;
  progressTrack.setAttribute("aria-valuenow", progress);
  progressValue.textContent = `${progress}% complete`;
}

increaseButton.addEventListener("click", () => {
  if (progress === 100) {
    alert("Progress is complete!");
    return;
  }
  progress = Math.min(progress + 10, 100);
  updateProgress();
});

resetButton.addEventListener("click", () => {
  progress = 0;
  updateProgress();
});
