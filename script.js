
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
    errorMessage.textContent =
      "Wrong password! Try again ❤️";
    passwordInput.focus();
  }
}

unlockButton.addEventListener("click", unlockSurprise);

passwordInput.addEventListener("keydown", function(event) {
  if (event.key === "Enter") {
    unlockSurprise();
  }
});

function startCountdown() {
  const target = new Date("2027-01-01T00:00:00").getTime();

  function update() {
    const distance = Math.max(0, target - Date.now());

    document.getElementById("days").textContent =
      String(Math.floor(distance / 86400000)).padStart(2, "0");

    document.getElementById("hours").textContent =
      String(Math.floor((distance % 86400000) / 3600000)).padStart(2, "0");

    document.getElementById("minutes").textContent =
      String(Math.floor((distance % 3600000) / 60000)).padStart(2, "0");

    document.getElementById("seconds").textContent =
      String(Math.floor((distance % 60000) / 1000)).padStart(2, "0");
  }

  update();
  if (window.countdownTimer) clearInterval(window.countdownTimer);
  window.countdownTimer = setInterval(update, 1000);
}
