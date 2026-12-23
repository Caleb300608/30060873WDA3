let currentSlide = 0;

const slides = document.querySelectorAll(".slide");

const nextButton = document.querySelector(".next");
const prevButton = document.querySelector(".prev");

function showSlide(index) {

    slides[currentSlide].classList.remove("active");

    currentSlide = (index + slides.length) % slides.length;

    slides[currentSlide].classList.add("active");

}

nextButton.addEventListener("click", function() {
    showSlide(currentSlide + 1);
});

prevButton.addEventListener("click", function() {
    showSlide(currentSlide - 1);
});

setInterval(function() {
    showSlide(currentSlide + 1);
}, 5000);



const propertySearch = document.getElementById("propertySearch");
const suggestions = document.getElementById("searchSuggestions");

const propertyNames = [
    "3-Bedroom House",
    "4-Bedroom House",
    "5-Bedroom House",
    "6-Bedroom House",
    "7-Bedroom House"
];

propertySearch.addEventListener("input", function() {
    const search = propertySearch.value.trim().toLowerCase();

    suggestions.innerHTML = "";

    if (search === "") return;

    propertyNames.forEach(name => {
        if (name.toLowerCase().includes(search)) {

            const link = document.createElement("a");

            link.textContent = name;

            link.href = "search Properties.html?search=" +
                encodeURIComponent(name);

            suggestions.appendChild(link);
        }
    });
});
