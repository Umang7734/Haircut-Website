const toggle = document.querySelector(".header__toggle");
const navbar = document.querySelector(".header__navbar-list");
const icon = document.querySelector(".header__toggle i");

toggle.addEventListener("click", () => {
  navbar.classList.toggle("active");

  // icon change (bars → cross)
  if (navbar.classList.contains("active")) {
    icon.classList.remove("fa-bars");
    icon.classList.add("fa-xmark");
  } else {
    icon.classList.remove("fa-xmark");
    icon.classList.add("fa-bars");
  }
});
