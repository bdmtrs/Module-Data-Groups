// === Countdown ===

let countdownTimer; // Countdown interval
let countdownRemainingSeconds; // Number of seconds remaining in the countdown
let isCountdownPaused = false; // Indicates whether the countdown is paused

function setAlarm() {
  // Stops the previous countdown
  clearInterval(countdownTimer);

  // Stops the previous alarm and background flashing
  pauseAlarm();
  stopFlashing();

  const alarmSet = document.getElementById("alarmSet");
  const pauseButton = document.getElementById("pause");

  // Converts the input value to a number
  countdownRemainingSeconds = Number(alarmSet.value);

  // Displays the initial time
  updateTimeRemaining(countdownRemainingSeconds);

  // Resets the pause state and enables the Pause button
  isCountdownPaused = false;
  pauseButton.innerText = "Pause";
  pauseButton.disabled = false;

  // Starts the countdown
  countdownTimer = setInterval(updateCountdown, 1000);
}

function updateCountdown() {
  // Decreases and displays the remaining time
  countdownRemainingSeconds--;
  updateTimeRemaining(countdownRemainingSeconds);

  // Activates the alarm when the countdown reaches zero
  if (countdownRemainingSeconds === 0) {
    clearInterval(countdownTimer);
    playAlarm();
    startFlashing();

    // Disables the Pause button
    document.getElementById("pause").disabled = true;
  }
}

function toggleCountdownPause() {
  const pauseButton = document.getElementById("pause");

  if (isCountdownPaused === false) {
    // Pauses the countdown
    clearInterval(countdownTimer);
    pauseButton.innerText = "Resume";
    isCountdownPaused = true;
  } else {
    // Resumes the countdown
    countdownTimer = setInterval(updateCountdown, 1000);
    pauseButton.innerText = "Pause";
    isCountdownPaused = false;
  }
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

// === Background flashing ===

let flashingTimer; // Background flashing interval

function startFlashing() {
  const flashColor = "red"; // Background color used for flashing
  const flashingDuration = 10000; // Maximum flashing duration in milliseconds
  const flashingInterval = 300; // Flashing interval in milliseconds
  let isHighlighted = false; // Indicates whether the background is highlighted
  let elapsedTime = 0; // Time elapsed in milliseconds

  // Switches the background color
  function flash() {
    isHighlighted = !isHighlighted;
    document.body.style.backgroundColor = isHighlighted ? flashColor : "";
  }

  // Changes the background color immediately
  flash();

  // Switches the background color at regular intervals
  flashingTimer = setInterval(function () {
    elapsedTime += flashingInterval;

    // Limits flashing duration to prevent an infinite loop in Jest tests
    if (elapsedTime >= flashingDuration) {
      stopFlashing();
      return;
    }

    flash();
  }, flashingInterval);
}

function stopFlashing() {
  // Stops the background flashing
  clearInterval(flashingTimer);

  // Restores the original background color
  document.body.style.backgroundColor = "";
}

// === Event listeners ===

// Registers the handler for the Stop Alarm button
document.getElementById("stop").addEventListener("click", stopFlashing);

// Registers the handler for the Pause button
document
  .getElementById("pause")
  .addEventListener("click", toggleCountdownPause);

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
