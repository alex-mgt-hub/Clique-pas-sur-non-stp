const btnNon = document.querySelector(".btn_non");
const btnOui = document.querySelector(".btn_oui");
const card = document.querySelector(".card_container");
const cardContent = document.querySelector(".card_content");

let initialized = false;
let card2HTML = null; // mémorise la card 2

/* =========================
   FONCTION BOUTON QUI FUIT
========================= */
function makeButtonRun(btn, container) {
  btn.style.position = "absolute";

  btn.addEventListener("mouseenter", () => {
    const btnRect = btn.getBoundingClientRect();
    const padding = 20;

    const maxX = container.clientWidth - btnRect.width - padding;
    const maxY = container.clientHeight - btnRect.height - padding;

    const x = Math.random() * maxX + padding;
    const y = Math.random() * maxY + padding;

    btn.style.left = x + "px";
    btn.style.top = y + "px";
  });
}

/* =========================
   POSITION INITIALE DU NON
========================= */
window.addEventListener("load", () => {
  const ouiRect = btnOui.getBoundingClientRect();
  const cardRect = card.getBoundingClientRect();

  btnNon.style.left = ouiRect.right - cardRect.left + 20 + "px";
  btnNon.style.top = ouiRect.top - cardRect.top + "px";

  initialized = true;
});

/* =========================
   CARD 1 : NON QUI FUIT
========================= */
makeButtonRun(btnNon, card);

/* =========================
   CLICK SUR OUI → CARD 2
========================= */
btnOui.addEventListener("click", () => {
  cardContent.classList.add("hide");

  setTimeout(() => {
    cardContent.innerHTML = `
      <div class="text_container">
        <img src="./assets/chat2.png" alt="happy" class="chat_2" />
        <h1 class="chat_title">lezzzzz goooo 💖</h1>
      </div>

      <button class="btn_change">changer d’avis ?</button>

      <p class="response_text">meilleur choix de ta vie</p>
    `;
    cardContent.classList.remove("hide");

    // mémorise la card 2
    card2HTML = cardContent.innerHTML;

    const chat2 = document.querySelector(".chat_2");
    const changeBtn = document.querySelector(".btn_change");
    let chaosInterval;

    /* ❤️ CŒURS AU HOVER */
    chat2.addEventListener("mouseenter", () => {
      chaosInterval = setInterval(() => {
        const heart = document.createElement("div");
        heart.className = "heart";
        heart.innerText = "❤️";

        const rect = chat2.getBoundingClientRect();
        const cardRect = card.getBoundingClientRect();

        heart.style.left =
          rect.left - cardRect.left + Math.random() * rect.width + "px";
        heart.style.top =
          rect.top - cardRect.top + rect.height / 2 + "px";

        card.appendChild(heart);
        setTimeout(() => heart.remove(), 1200);
      }, 120);
    });

    chat2.addEventListener("mouseleave", () => {
      clearInterval(chaosInterval);
    });

    /* bouton changer d’avis */
    changeBtn.addEventListener("click", showChangeMindCard);
  }, 400);
});

/* =========================
   CARD 3 : CHANGER D’AVIS
========================= */
/* =========================
   FONCTION BOUTON QUI FUIT (Oui limité à la card)
========================= */
function makeButtonRun(btn, container, btnNonEl = null) {
  btn.addEventListener("mouseenter", () => {
    const padding = 10;
    const containerWidth = container.clientWidth;
    const containerHeight = container.clientHeight;
    const btnWidth = btn.offsetWidth;
    const btnHeight = btn.offsetHeight;

    let x, y, attempts = 0;

    do {
      x = Math.random() * (containerWidth - btnWidth - 2 * padding) + padding;
      y = Math.random() * (containerHeight - btnHeight - 2 * padding) + padding;
      attempts++;
    } while (
      btnNonEl &&
      x + btnWidth > btnNonEl.offsetLeft - 5 &&
      x < btnNonEl.offsetLeft + btnNonEl.offsetWidth + 5 &&
      y + btnHeight > btnNonEl.offsetTop - 5 &&
      y < btnNonEl.offsetTop + btnNonEl.offsetHeight + 5 &&
      attempts < 10
    );

    // ✅ Limite le bouton Oui aux bords de la card
    if (x + btnWidth > containerWidth) x = containerWidth - btnWidth - padding;
    if (y + btnHeight > containerHeight) y = containerHeight - btnHeight - padding;
    if (x < 0) x = padding;
    if (y < 0) y = padding;

    btn.style.left = x + "px";
    btn.style.top = y + "px";
  });
}

/* CARD 3 */
function showChangeMindCard() {
  cardContent.classList.add("hide");

  setTimeout(() => {
    cardContent.innerHTML = `
      <h1 class="chat_title">Tu veux changer d’avis ? 😭</h1>
      <div class="button_container change_container">
        <button class="btn_oui">oui</button>
        <button class="btn_non">non</button>
      </div>
    `;
    cardContent.classList.remove("hide");

    const btnOui = document.querySelector(".btn_oui");
    const btnNon = document.querySelector(".btn_non");
    const container = document.querySelector(".change_container");

    // ✅ Oui farceur limité au container
    function makeButtonRun(btn, container) {
      btn.addEventListener("mouseenter", () => {
        const padding = 5;
        const maxX = container.clientWidth - btn.offsetWidth - padding;
        const maxY = container.clientHeight - btn.offsetHeight - padding;

        const x = Math.random() * maxX;
        const y = Math.random() * maxY;

        btn.style.left = x + "px";
        btn.style.top = y + "px";
      });
    }

    // Initialise Oui à gauche du conteneur
    btnOui.style.position = "absolute";

const containerWidth = container.clientWidth;
const btnWidth = btnOui.offsetWidth;
const offsetLeft = -30; // décalage vers la gauche, ajuste selon ton goût

btnOui.style.left = (containerWidth - btnWidth) / 2 + offsetLeft + "px";
btnOui.style.top = "50%";
btnOui.style.transform = "translateY(-50%)"; // centré verticalement
    // Active fuite Oui
    makeButtonRun(btnOui, container);

    // Non ramène à la card 2
    btnNon.addEventListener("click", () => {
      if (!card2HTML) return;
      cardContent.classList.add("hide");
      setTimeout(() => {
        cardContent.innerHTML = card2HTML;
        cardContent.classList.remove("hide");
      }, 400);
    });
  }, 400);
}

