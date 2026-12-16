const images = [
  "./assets/cute-cat-a.png",
  "./assets/cute-cat-b.jpg",
  "./assets/cute-cat-c.jpg",
];

// === Image navigation ===

let currentImageIndex = 0; // Index of the currently displayed image

function displayImage() {
  const carouselImage = document.getElementById("carousel-img");
  const imageNumber = document.getElementById("image-number");

  carouselImage.src = images[currentImageIndex];
  imageNumber.innerText = currentImageIndex + 1;
}

function showNextImage() {
  currentImageIndex++;

  // Returns to the first image when the end of the array is reached
  if (currentImageIndex >= images.length) {
    currentImageIndex = 0;
  }

  displayImage();
}

function showPreviousImage() {
  currentImageIndex--;

  // Returns to the last image when the beginning of the array is passed
  if (currentImageIndex < 0) {
    currentImageIndex = images.length - 1;
  }

  displayImage();
}

// === Auto-play ===

let autoPlayTimer; // Auto-play interval

// Starts auto-play by converting the selected delay to milliseconds
function startAutoPlay(navigateImage) {
  const delaySelect = document.getElementById("slideshow-delay");
  const delay = Number(delaySelect.value);

  autoPlayTimer = setInterval(navigateImage, delay * 1000);
  updateNavigationButtons(true);
}

function startAutoForward() {
  startAutoPlay(showNextImage);
}

function startAutoBackward() {
  startAutoPlay(showPreviousImage);
}

function stopAutoPlay() {
  clearInterval(autoPlayTimer);
  updateNavigationButtons(false);
}

function updateNavigationButtons(isAutoPlayActive) {
  document.getElementById("auto-backward").disabled = isAutoPlayActive;
  document.getElementById("backward-btn").disabled = isAutoPlayActive;
  document.getElementById("forward-btn").disabled = isAutoPlayActive;
  document.getElementById("auto-forward").disabled = isAutoPlayActive;
  document.getElementById("stop").disabled = !isAutoPlayActive;
  document.getElementById("slideshow-delay").disabled = isAutoPlayActive;
}

// === Event listeners ===

// Displays the next image when the Forward button is clicked
document.getElementById("forward-btn").addEventListener("click", showNextImage);

// Displays the previous image when the Back button is clicked
document
  .getElementById("backward-btn")
  .addEventListener("click", showPreviousImage);

// Starts forward auto-play when the Auto Forward button is clicked
document
  .getElementById("auto-forward")
  .addEventListener("click", startAutoForward);

// Starts backward auto-play when the Auto Back button is clicked
document
  .getElementById("auto-backward")
  .addEventListener("click", startAutoBackward);

// Stops auto-play when the Stop button is clicked
document.getElementById("stop").addEventListener("click", stopAutoPlay);
