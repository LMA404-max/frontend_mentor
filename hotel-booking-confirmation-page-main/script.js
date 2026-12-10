const btn = document.querySelector("#menu_open_btn");
const btnClose = document.querySelector("#menu_close_btn");
const menu = document.querySelector(".menu-container");

btn.addEventListener("click", () => {
  menu.classList.add("open");
});

btnClose.addEventListener("click", () => {
  menu.classList.remove("open");
});

menu.classList.add("no-scroll");
