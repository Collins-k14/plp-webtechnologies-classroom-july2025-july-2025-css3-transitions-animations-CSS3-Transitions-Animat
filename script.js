// Global counter demo
let globalCounter = 0;

function calculateArea(width, height) {
  return width * height;
}

function incrementCounter() {
  let localMessage = "Counter increased!";
  globalCounter++;
  console.log(localMessage, "Global counter:", globalCounter);
  return globalCounter;
}

function showArea() {
  let area = calculateArea(5, 10);
  document.getElementById("areaResult").innerText = `Area of 5x10 = ${area}`;
}

function incrementGlobalCounter() {
  let count = incrementCounter();
  document.getElementById("counterResult").innerText = `Counter: ${count}`;
}

// Spinner logic
let loadingTimers = {};

function startLoading(spinnerId, textId, duration = 0, message = "Loading...") {
  let spinner = document.getElementById(spinnerId);
  let loadingText = document.getElementById(textId);

  spinner.classList.add("active");
  loadingText.style.display = "block";
  loadingText.innerText = message;

  if (duration > 0) {
    clearTimeout(loadingTimers[spinnerId]);
    loadingTimers[spinnerId] = setTimeout(() => {
      stopLoading(spinnerId, textId);
    }, duration);
  }
}

function stopLoading(spinnerId, textId) {
  let spinner = document.getElementById(spinnerId);
  let loadingText = document.getElementById(textId);

  spinner.classList.remove("active");
  loadingText.style.display = "none";
  clearTimeout(loadingTimers[spinnerId]);
}

// Modal logic
function openModal() {
  const modal = document.getElementById("myModal");
  modal.classList.add("show");
}

function closeModal() {
  const modal = document.getElementById("myModal");
  modal.classList.remove("show");
}

// ✅ Close modal when clicking outside content
window.addEventListener("click", function(event) {
  const modal = document.getElementById("myModal");
  if (event.target === modal) {
    closeModal();
  }
});
