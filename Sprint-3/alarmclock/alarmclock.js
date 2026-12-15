function setAlarm() {
  const alarmSet = document.getElementById("alarmSet");

  // Converts the input value to a number
  let remainingSeconds = Number(alarmSet.value);

  // Displays the initial time
  updateTimeRemaining(remainingSeconds);
}

function updateTimeRemaining(totalSeconds) {
  const timeRemaining = document.getElementById("timeRemaining");

  // Converts the total seconds into minutes and seconds
  const minutes = Math.floor(totalSeconds / 60);
  const seconds = totalSeconds % 60;

  // Formats minutes and seconds as two-digit strings
  const formattedMinutes = String(minutes).padStart(2, "0");
  const formattedSeconds = String(seconds).padStart(2, "0");

  // Updates the heading with the formatted time
  timeRemaining.innerText = `Time Remaining: ${formattedMinutes}:${formattedSeconds}`;
}

// DO NOT EDIT BELOW HERE

var audio = new Audio("alarmsound.mp3");

function setup() {
  document.getElementById("set").addEventListener("click", () => {
    setAlarm();
  });

  document.getElementById("stop").addEventListener("click", () => {
    pauseAlarm();
  });
}

function playAlarm() {
  audio.play();
}

function pauseAlarm() {
  audio.pause();
}

window.onload = setup;
