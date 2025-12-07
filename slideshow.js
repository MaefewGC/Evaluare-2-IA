let slides = document.querySelectorAll(".slideshow img");
let index = 0;

slides.forEach((img, i) => {
    if (i !== 0) img.style.display = "none";
});

function showNextSlide() {
    slides[index].style.display = "none";

    index++;
    if (index >= slides.length) index = 0;

    slides[index].style.display = "block";
}

setInterval(showNextSlide, 3000);