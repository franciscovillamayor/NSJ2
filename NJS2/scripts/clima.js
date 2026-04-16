
console.log("CLIMA TOTAL - Sistema cargado correctamente");

document.addEventListener("DOMContentLoaded", () => {
    const cards = document.querySelectorAll(".card");
    cards.forEach(card => {
        card.addEventListener("mouseenter", () => {
            card.style.transition = "transform 0.3s ease";
        });
    });
});
