// Initialisation
document.addEventListener("DOMContentLoaded", () => {
    console.log("Page chargée, JavaScript fonctionnel.");
});

// Gestion de la barre de recherche
const searchInput = document.getElementById("Search-input");
const searchIcon = document.getElementById("search-icon");

searchIcon.addEventListener("click", () => {
    alert(`Vous avez recherché : ${searchInput.value}`);
});

// Gestion des codes promotionnels
const promoCodeInput = document.querySelector(".promocode-input");
const promoCodeBtn = document.querySelector(".promocode-btn");

promoCodeBtn.addEventListener("click", () => {
    const code = promoCodeInput.value.trim();
    if (code) {
        alert(`Code promo appliqué : ${code}`);
    } else {
        alert("Veuillez entrer un code promotionnel valide.");
    }
});

// Gestion des boutons de confirmation
const confirmationButton = document.querySelector(".Confirmation-button");
confirmationButton.addEventListener("click", () => {
    alert("Votre réservation a été confirmée !");
});

// Exemple de fonctionnalité pour les icônes du navbar
const navIcons = document.querySelectorAll(".nav-child3-icon");

navIcons.forEach((icon) => {
    icon.addEventListener("click", () => {
        alert(`Icône ${icon.classList[1]} cliquée.`);
    });
});
