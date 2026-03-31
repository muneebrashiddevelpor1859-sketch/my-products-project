let scrollAmount = 0;

function slideRight() {
  const slider = document.querySelector(".slider");
  scrollAmount += 220; // image width + gap
  slider.style.transform = `translateX(-${scrollAmount}px)`;
}

function slideLeft() {
  const slider = document.querySelector(".slider");
  scrollAmount -= 220;
  if (scrollAmount < 0) scrollAmount = 0;
  slider.style.transform = `translateX(-${scrollAmount}px)`;
}


