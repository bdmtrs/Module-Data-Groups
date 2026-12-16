const images = [
  "./assets/cute-cat-a.png",
  "./assets/cute-cat-b.jpg",
  "./assets/cute-cat-c.jpg",
];

// === Image navigation ===

let currentImageIndex = 0; // Index of the currently displayed image

function displayImage() {
  const carouselImage = document.getElementById("carousel-img");

  carouselImage.src = images[currentImageIndex];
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

// === Event listeners ===

// Displays the next image when the Forward button is clicked
document.getElementById("forward-btn").addEventListener("click", showNextImage);

// Displays the previous image when the Backwards button is clicked
document
  .getElementById("backward-btn")
  .addEventListener("click", showPreviousImage);
