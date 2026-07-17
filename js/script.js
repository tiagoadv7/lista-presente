const giftList = document.getElementById("gift-list");
const cartBtn = document.getElementById("cart-btn");
const cartModal = document.getElementById("cart-modal");
const cartItemsContainer = document.getElementById("cart-items");
const checkoutBtn = document.getElementById("checkout-btn");
const closeModalBtn = document.getElementById("close-modal-btn");
const cartCounter = document.getElementById("cart-count");
const guestNameInput = document.getElementById("guest-name");
const envelopeStage = document.getElementById("envelope-stage");
const inviteOverlay = document.getElementById("invite-overlay");
const mainContent = document.getElementById("main-content");
const giftListSection = document.getElementById("gift-list-section");
const giftShortcutBtn = document.getElementById("gift-shortcut-btn");

const gifts = [
  { name: "Jogo de pratos", icon: "fa-utensils" },
  { name: "Jogo de copos", icon: "fa-whiskey-glass" },
  { name: "Jogo de talheres", icon: "fa-utensil-spoon" },
  { name: "Jogo de xícaras", icon: "fa-mug-hot" },
  { name: "Lixeira", icon: "fa-trash-can" },
  { name: "Potes de mantimentos", icon: "fa-box-open" },
  { name: "Tábua de corte", icon: "fa-scissors" },
  { name: "Escorredor de louça", icon: "fa-sink" },
  { name: "Forma de bolo", icon: "fa-cake-candles" },
  { name: "Jogo de panelas", icon: "fa-fire" },
  { name: "Jarra", icon: "fa-wine-bottle" },
  { name: "Liquidificador", icon: "fa-blender" },
  { name: "Jogo de toalhas", icon: "fa-bath" },
  { name: "Lençol", icon: "fa-bed" },
  { name: "Travesseiros", icon: "fa-moon" },
  { name: "Fronhas", icon: "fa-cloud" },
  { name: "Panela de pressão", icon: "fa-gauge-high" },
  { name: "Jogo de cama king", icon: "fa-bed" },
  { name: "Porta temperos", icon: "fa-pepper-hot" },
  { name: "Jogo de sobremesa", icon: "fa-ice-cream" },
  { name: "Escorredor de alimentos", icon: "fa-filter" },
  { name: "Ralador", icon: "fa-carrot" },
  { name: "Kits de utensílios de silicone", icon: "fa-toolbox" }
];

let cart = [];

function renderGiftList() {
  giftList.innerHTML = "";

  gifts.forEach(({ name: giftName, icon }) => {
    const isSelected = cart.includes(giftName);
    const card = document.createElement("div");
    card.className = `flex items-center justify-between rounded-2xl border p-3 shadow-sm transition ${
      isSelected ? "border-emerald-300 bg-emerald-50/80" : "border-stone-200 bg-stone-50/80"
    }`;
    card.innerHTML = `
      <div class="flex items-center gap-3">
        <div class="flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-lg ${
          isSelected ? "bg-emerald-500/10 text-emerald-600" : "bg-[#8b5e3c]/10 text-[#8b5e3c]"
        }">
          <i class="fa-solid ${icon}"></i>
        </div>
        <div>
          <p class="font-semibold text-slate-800">${giftName}</p>
          ${
            isSelected
              ? `<p class="text-sm font-semibold text-emerald-600">Você escolheu este presente</p>`
              : ""
          }
        </div>
      </div>
      ${
        isSelected
          ? ""
          : `<button class="add-to-cart-btn rounded-full bg-[#8b5e3c] px-3 py-2 text-sm font-semibold text-white transition hover:bg-[#6f4a2e]" data-name="${giftName}">
              <i class="fa-solid fa-plus mr-1"></i>Selecionar
            </button>`
      }
    `;
    giftList.appendChild(card);
  });
}

function updateCartModal() {
  cartItemsContainer.innerHTML = "";

  if (cart.length === 0) {
    cartItemsContainer.innerHTML = `
      <div class="rounded-2xl border border-dashed border-stone-300 p-3 text-center text-sm text-slate-500">
        <p>Você ainda não escolheu nenhum presente.</p>
        <button id="select-gift-btn" class="mt-3 inline-flex items-center justify-center gap-2 rounded-full bg-[#8b5e3c] px-4 py-2 text-sm font-semibold text-white">
          <i class="fa-solid fa-gift"></i>Selecionar presente
        </button>
      </div>
    `;
    cartCounter.textContent = "0";
    return;
  }

  cart.forEach((name) => {
    const itemElement = document.createElement("div");
    itemElement.className = "flex items-center justify-between rounded-2xl bg-white p-2 shadow-sm";
    itemElement.innerHTML = `
      <div>
        <p class="font-semibold text-slate-800">${name}</p>
      </div>
      <button class="remove-from-cart-btn rounded-full bg-stone-100 px-2 py-1 text-sm text-slate-600" data-name="${name}">
        <i class="fa-solid fa-trash-can mr-1"></i>Remover
      </button>
    `;
    cartItemsContainer.appendChild(itemElement);
  });

  cartCounter.textContent = cart.length;
}

function updateCartButtonVisibility() {
  if (cart.length > 0) {
    cartBtn.classList.remove("hidden");
    cartBtn.classList.add("flex");
  } else {
    cartBtn.classList.add("hidden");
    cartBtn.classList.remove("flex");
  }
}

function addToCart(name) {
  if (cart.includes(name)) {
    return;
  }

  cart.push(name);
  updateCartModal();
  renderGiftList();
  updateCartButtonVisibility();
}

function removeItemCart(name) {
  cart = cart.filter((itemName) => itemName !== name);
  updateCartModal();
  renderGiftList();
  updateCartButtonVisibility();
}

function openCartModal() {
  updateCartModal();
  cartModal.classList.remove("hidden");
  cartModal.classList.add("flex");
}

function closeCartModal() {
  cartModal.classList.add("hidden");
  cartModal.classList.remove("flex");
}

function showGiftList() {
  giftListSection.classList.remove("hidden");
  giftListSection.scrollIntoView({ behavior: "smooth", block: "start" });
}

cartBtn.addEventListener("click", openCartModal);

giftShortcutBtn.addEventListener("click", showGiftList);

cartModal.addEventListener("click", (event) => {
  if (event.target === cartModal) {
    closeCartModal();
  }
});

closeModalBtn.addEventListener("click", closeCartModal);

giftList.addEventListener("click", (event) => {
  const parentButton = event.target.closest(".add-to-cart-btn");

  if (parentButton) {
    const name = parentButton.getAttribute("data-name");
    addToCart(name);
  }
});

cartItemsContainer.addEventListener("click", (event) => {
  const removeButton = event.target.closest(".remove-from-cart-btn");

  if (removeButton) {
    const name = removeButton.getAttribute("data-name");
    removeItemCart(name);
    return;
  }

  const selectGiftButton = event.target.closest("#select-gift-btn");

  if (selectGiftButton) {
    closeCartModal();
    showGiftList();
  }
});

checkoutBtn.addEventListener("click", () => {
  if (cart.length === 0) {
    Toastify({
      text: "Escolha pelo menos um presente antes de confirmar.",
      duration: 3000,
      close: true,
      gravity: "top",
      position: "right",
      style: {
        background: "#ef4444"
      }
    }).showToast();
    return;
  }

  if (guestNameInput.value.trim() === "") {
    Toastify({
      text: "Digite o seu nome para confirmar a presença.",
      duration: 3000,
      close: true,
      gravity: "top",
      position: "right",
      style: {
        background: "#ef4444"
      }
    }).showToast();
    return;
  }

  const selectedItems = cart.map((name) => `• ${name}`).join("\n");
  const message = encodeURIComponent(`Olá! Quero confirmar minha presença no chá de casa nova.\nNome: ${guestNameInput.value.trim()}\nPresentes : ${selectedItems}`);
  const phone = "559181813299";

  window.open(`https://wa.me/${phone}?text=${message}`, "_blank");

  cart = [];
  guestNameInput.value = "";
  updateCartModal();
  renderGiftList();
  closeCartModal();
});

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

renderGiftList();
updateCartModal();
