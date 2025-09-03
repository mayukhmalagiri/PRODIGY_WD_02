// Select elements from HTML
let display = document.getElementById("display");
let startBtn = document.getElementById("startBtn");
let pauseBtn = document.getElementById("pauseBtn");
let resetBtn = document.getElementById("resetBtn");

// Variables to keep track of time
let timer = null;   // stores the setInterval reference
let seconds = 0;
let minutes = 0;
let hours = 0;
let isRunning = false; // flag to check if stopwatch is running

// Function to update stopwatch display
function updateDisplay() {
  // Format time (e.g., 05 instead of 5)
  let h = hours < 10 ? "0" + hours : hours;
  let m = minutes < 10 ? "0" + minutes : minutes;
  let s = seconds < 10 ? "0" + seconds : seconds;

  display.innerText = `${h}:${m}:${s}`;
}

// Function to start stopwatch
function startTimer() {
  if (!isRunning) {
    isRunning = true;
    timer = setInterval(() => {
      seconds++;

      if (seconds === 60) {
        seconds = 0;
        minutes++;
      }

      if (minutes === 60) {
        minutes = 0;
        hours++;
      }

      updateDisplay();
    }, 1000); // run every 1 second
  }
}

// Function to pause stopwatch
function pauseTimer() {
  clearInterval(timer);
  isRunning = false;
}

// Function to reset stopwatch
function resetTimer() {
  clearInterval(timer);
  isRunning = false;
  seconds = 0;
  minutes = 0;
  hours = 0;
  updateDisplay();
}

// Event listeners for buttons
startBtn.addEventListener("click", startTimer);
pauseBtn.addEventListener("click", pauseTimer);
resetBtn.addEventListener("click", resetTimer);

// Initial display
updateDisplay();
