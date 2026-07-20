const envelopeStage = document.getElementById("envelope-stage");
const inviteOverlay = document.getElementById("invite-overlay");
const mainContent = document.getElementById("main-content");

let inviteOpened = false;

function openInvite() {
  if (inviteOpened) {
    return;
  }
  inviteOpened = true;

  inviteOverlay.classList.add("opening");
  setTimeout(() => {
    inviteOverlay.classList.add("is-open");
    mainContent.classList.add("show");
  }, 1300);
  setTimeout(() => {
    inviteOverlay.classList.add("hidden");
  }, 1550);
}

envelopeStage.addEventListener("click", openInvite);

const EVENT_DATE = new Date("2026-08-02T17:00:00");
const cdDays = document.getElementById("cd-days");
const cdHours = document.getElementById("cd-hours");
const cdMinutes = document.getElementById("cd-minutes");
const cdSeconds = document.getElementById("cd-seconds");

function updateCountdown() {
  const diff = EVENT_DATE.getTime() - Date.now();

  if (diff <= 0) {
    cdDays.textContent = "00";
    cdHours.textContent = "00";
    cdMinutes.textContent = "00";
    cdSeconds.textContent = "00";
    return;
  }

  const totalSeconds = Math.floor(diff / 1000);
  const days = Math.floor(totalSeconds / 86400);
  const hours = Math.floor((totalSeconds % 86400) / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;

  cdDays.textContent = String(days).padStart(2, "0");
  cdHours.textContent = String(hours).padStart(2, "0");
  cdMinutes.textContent = String(minutes).padStart(2, "0");
  cdSeconds.textContent = String(seconds).padStart(2, "0");
}

updateCountdown();
setInterval(updateCountdown, 1000);
