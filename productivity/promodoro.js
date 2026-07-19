let time = 25 * 60;
let timerId = null;
let isBreak = false;

function updateDisplay() {
  const minutes = String(Math.floor(time / 60)).padStart(2, '0');
  const seconds = String(time % 60).padStart(2, '0');
  document.getElementById('timer').textContent = `${minutes}:${seconds}`;
}

function startTimer() {
  if (!timerId) {
    timerId = setInterval(() => {
      time--;
      updateDisplay();

      if (time <= 0) {
        clearInterval(timerId);
        timerId = null;

        if (isBreak) {
          alert("Break over! Let's work again 💪");
          time = 25 * 60;
          document.getElementById("sessionLabel").textContent = "Focus Time!";
        } else {
          alert("Time for a 5-minute break! 🌸");
          time = 5 * 60;
          document.getElementById("sessionLabel").textContent = "Break Time!";
        }

        isBreak = !isBreak;
        updateDisplay();
      }
    }, 1000);
  }
}

function pauseTimer() {
  clearInterval(timerId);
  timerId = null;
}

function resetTimer() {
  pauseTimer();
  time = 25 * 60;
  isBreak = false;
  document.getElementById("sessionLabel").textContent = "Focus Time!";
  updateDisplay();
}

window.onload = updateDisplay;
