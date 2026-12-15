let countdownTimer;

function setAlarm() {
  // Stops the previous countdown
  clearInterval(countdownTimer);

  // Stops the previous alarm and background flashing
  pauseAlarm();
  stopFlashing();

  const alarmSet = document.getElementById("alarmSet");

  // Converts the input value to a number
  let remainingSeconds = Number(alarmSet.value);

  // Displays the initial time
  updateTimeRemaining(remainingSeconds);

  // Updates the remaining time and checks if the alarm should play
  function countdown() {
    remainingSeconds--;
    updateTimeRemaining(remainingSeconds);

    if (remainingSeconds === 0) {
      clearInterval(countdownTimer);
      playAlarm();
      startFlashing();
    }
  }

  // Starts the countdown
  countdownTimer = setInterval(countdown, 1000);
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

let flashingTimer;

function startFlashing() {
  const flashColor = "red"; // Background color used for flashing
  const flashingDurationSeconds = 30; // Maximum flashing duration in seconds
  let isHighlighted = false; // Indicates whether the background is highlighted
  let elapsedSeconds = 0; // Number of seconds since flashing started

  // Switches the background color
  function flash() {
    isHighlighted = !isHighlighted;
    document.body.style.backgroundColor = isHighlighted ? flashColor : "";
  }

  // Changes the background color immediately
  flash();

  // Switches the background color every second
  flashingTimer = setInterval(function () {
    elapsedSeconds++;

    // Limits flashing duration to prevent an infinite loop in Jest tests
    if (elapsedSeconds === flashingDurationSeconds) {
      stopFlashing();
      return;
    }

    flash();
  }, 300);
}

function stopFlashing() {
  // Stops the background flashing
  clearInterval(flashingTimer);

  // Restores the original background color
  document.body.style.backgroundColor = "";
}

// Registers the handler for the Stop Alarm button
document.getElementById("stop").addEventListener("click", stopFlashing);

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
