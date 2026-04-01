let ms = 0, seconds = 0, minutes = 0, hours = 0;
let timer = null;
let lapCount = 1;

function updateDisplay() {
  let h = String(hours).padStart(2, '0');
  let m = String(minutes).padStart(2, '0');
  let s = String(seconds).padStart(2, '0');
  let milli = String(ms).padStart(2, '0');

  document.getElementById("display").innerText = `${h}:${m}:${s}:${milli}`;
}

function start() {
  if (timer !== null) return;

  timer = setInterval(() => {
    ms++;

    if (ms === 100) {
      ms = 0;
      seconds++;
    }

    if (seconds === 60) {
      seconds = 0;
      minutes++;
    }

    if (minutes === 60) {
      minutes = 0;
      hours++;
    }

    updateDisplay();
  }, 10);
}

function pause() {
  clearInterval(timer);
  timer = null;
}

function reset() {
  clearInterval(timer);
  timer = null;

  ms = seconds = minutes = hours = 0;
  lapCount = 1;

  updateDisplay();
  document.getElementById("laps").innerHTML = "";
}

function lap() {
  let lapTime = document.getElementById("display").innerText;
  let li = document.createElement("li");

  li.innerText = `Lap ${lapCount} - ${lapTime}`;
  lapCount++;

  document.getElementById("laps").appendChild(li);
}