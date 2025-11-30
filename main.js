let button = document.querySelector(".mobile-menu");
let menu = document.querySelector(".header ul");

function toggleClass() {
    menu.classList.toggle("active");
}

button.addEventListener("click",toggleClass)