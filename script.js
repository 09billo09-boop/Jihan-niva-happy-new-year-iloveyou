const SECRET_PASSWORD = "10/03/2025";

const lockScreen = document.getElementById("lock-screen");
const mainContent = document.getElementById("main-content");
const passwordInput = document.getElementById("password");
const errorMessage = document.getElementById("error");
const unlockButton = document.getElementById("unlock-button");

function unlockSurprise() {
  const entered = passwordInput.value.trim();

  if (entered === SECRET_PASSWORD) {
    lockScreen.classList.add("hidden");
    mainContent.classList.remove("hidden");
    errorMessage.textContent = "";
    window.scrollTo({ top: 0, behavior: "smooth" });
    startCountdown();
  } else {
    errorMessage.textContent = "Wrong password! Try again ❤️";
    passwordInput.focus();
  }
}

unlockButton.addEventListener("click", unlockSurprise);
passwordInput.addEventListener("keydown", function(event) {
  if (event.key === "Enter") unlockSurprise();
});

function startCountdown() {
  const target = new Date("2027-01-01T00:00:00").getTime();

  function update() {
    const distance = Math.max(0, target - Date.now());
    document.getElementById("days").textContent = String(Math.floor(distance / 86400000)).padStart(2, "0");
    document.getElementById("hours").textContent = String(Math.floor((distance % 86400000) / 3600000)).padStart(2, "0");
    document.getElementById("minutes").textContent = String(Math.floor((distance % 3600000) / 60000)).padStart(2, "0");
    document.getElementById("seconds").textContent = String(Math.floor((distance % 60000) / 1000)).padStart(2, "0");
  }

  update();
  if (window.countdownTimer) clearInterval(window.countdownTimer);
  window.countdownTimer = setInterval(update, 1000);
}

// Photo cards: tap once to remove the red cover and open the full photo.
const photoViewer = document.getElementById("photo-viewer");
const viewerImage = document.getElementById("viewer-image");
const viewerClose = document.getElementById("viewer-close");

function openPhoto(card) {
  const image = card.querySelector("img");
  if (!image || !image.complete || image.naturalWidth === 0) return;
  card.classList.add("revealed");
  viewerImage.src = image.src;
  viewerImage.alt = image.alt || "Memory photo";
  photoViewer.classList.add("open");
  document.body.style.overflow = "hidden";
  viewerClose.focus();
}

function closePhoto() {
  photoViewer.classList.remove("open");
  viewerImage.src = "";
  document.body.style.overflow = "";
}

document.querySelectorAll(".gallery figure").forEach(function(card) {
  card.addEventListener("click", function() { openPhoto(card); });
  card.addEventListener("keydown", function(event) {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      openPhoto(card);
    }
  });
});

viewerClose.addEventListener("click", closePhoto);
photoViewer.addEventListener("click", function(event) {
  if (event.target === photoViewer) closePhoto();
});

// Gift box: open the surprise popup.
const giftButton = document.getElementById("gift-button");
const giftPopup = document.getElementById("gift-popup");
const popupClose = document.getElementById("popup-close");

giftButton.addEventListener("click", function() {
  giftPopup.classList.add("open");
  document.body.style.overflow = "hidden";
  popupClose.focus();
});

function closeGiftPopup() {
  giftPopup.classList.remove("open");
  document.body.style.overflow = "";
}

popupClose.addEventListener("click", closeGiftPopup);
giftPopup.addEventListener("click", function(event) {
  if (event.target === giftPopup) closeGiftPopup();
});

document.addEventListener("keydown", function(event) {
  if (event.key === "Escape") {
    if (photoViewer.classList.contains("open")) closePhoto();
    if (giftPopup.classList.contains("open")) closeGiftPopup();
  }
});
