const menu = document.querySelector("#menu");
const nav = document.querySelector("nav");
const links = nav.querySelector(".links");

nav.addEventListener("click", (event) => {
  if (!event.target.closest("#menu")) return;

  links.classList.toggle("active");
});