let minutes = 25;
let seconds = 0;
let isPaused = false;
let timer = null;

document.addEventListener("DOMContentLoaded", () => {
  const startBtn = document.getElementById("start");
  const pauseBtn = document.getElementById("pause");
  const resetBtn = document.getElementById("reset");

  startBtn.addEventListener("click", startTimer);
  pauseBtn.addEventListener("click", () => {
    pauseTimer();
    pauseBtn.textContent = isPaused ? "Resume" : "Pause";
  });
  resetBtn.addEventListener("click", () => {
    resetTimer();
    pauseBtn.textContent = "Pause";
  });

  updateTimerDisplay();
});

function startTimer() {
  if (timer) return; //already running
  //call updatePage every second
  timer = setInterval(updatePage, 1000);
}

function pauseTimer() {
  isPaused = !isPaused;
}

function resetTimer() {
  clearInterval(timer);
  timer = null;
  minutes = 25;
  seconds = 0;
  isPaused = false;
  updateTimerDisplay();
}

function updatePage() {
  if (isPaused) return;

  //if there is still time left
  if (minutes > 0 || seconds > 0) {
    if (seconds === 0) {
      minutes--;
      seconds = 59;
    } else {
      seconds--;
    }
  } else {
    //done
    clearInterval(timer);
    timer = null;
    updateTimerDisplay();
    setTimeout(() => alert("Break timeee!"), 50);
    return;
  }

  updateTimerDisplay();
}

function updateTimerDisplay() {
  const timerDisplay = document.getElementById("timer");
  timerDisplay.textContent =
    `${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
}
