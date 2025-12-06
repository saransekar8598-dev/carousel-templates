let cards = document.querySelectorAll(".card");
let dots = document.querySelectorAll(".dot");
let index = 0;

function updateCarousel() {
    cards.forEach(c => c.classList.remove("active"));
    dots.forEach(d => d.classList.remove("active"));

    cards[index].classList.add("active");
    dots[index].classList.add("active");
}

document.getElementById("next").onclick = () => {
    index = (index + 1) % cards.length;
    updateCarousel();
}

document.getElementById("prev").onclick = () => {
    index = (index - 1 + cards.length) % cards.length;
    updateCarousel();
}

setInterval(() => {
    index = (index + 1) % cards.length;
    updateCarousel();
}, 5000); 
