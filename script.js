document.documentElement.classList.add("js");
document.addEventListener("DOMContentLoaded", () => {
  const menu = document.getElementById("menu");
  const nav = document.getElementById("nav");
  menu.addEventListener("click", () => {
    menu.setAttribute("aria-expanded", nav.classList.toggle("open"));
  });
});
