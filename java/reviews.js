const slider = document.getElementById("slider");
const slides = document.querySelectorAll(".slide");
const dotsContainer = document.getElementById("dots");

let index = 0;

// Create dots
slides.forEach((_, i) => {
    let dot = document.createElement("span");
    dot.classList.add("dot");
    if (i === 0) dot.classList.add("active");
    dot.addEventListener("click", () => moveToSlide(i));
    dotsContainer.appendChild(dot);
});

const dots = document.querySelectorAll(".dot");

function moveToSlide(i) {
    index = i;
    slider.style.transform = `translateX(-${index * 100}%)`;
    updateDots();
}

function updateDots() {
    dots.forEach(d => d.classList.remove("active"));
    dots[index].classList.add("active");
}

// Auto Slide
setInterval(() => {
    index = (index + 1) % slides.length;
    moveToSlide(index);
}, 4000);
