document.addEventListener("DOMContentLoaded", () => {

    const track = document.querySelector(".carousel-track");
    const slides = track.querySelectorAll("img");
    const btnNext = document.querySelector(".carousel-btn.next");
    const btnPrev = document.querySelector(".carousel-btn.prev");

    let index = 0;

    // Sécurité
    if (!track || slides.length === 0) return;

    // Force layout
    track.style.display = "flex";
    track.style.transition = "transform 0.4s ease";
    slides.forEach(slide => {
        slide.style.minWidth = "100%";
    });

    function updateCarousel() {
        track.style.transform = `translateX(-${index * 100}%)`;
    }

    btnNext.addEventListener("click", () => {
        index = (index + 1) % slides.length;
        updateCarousel();
    });

    btnPrev.addEventListener("click", () => {
        index = (index - 1 + slides.length) % slides.length;
        updateCarousel();
    });

});
