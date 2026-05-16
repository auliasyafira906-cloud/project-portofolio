// BUTTON SCROLL
function scrollToAbout() {
  document.getElementById("about").scrollIntoView({
    behavior: "smooth"
  });
}

// FADE ANIMATION
const fades = document.querySelectorAll(".fade");

window.addEventListener("scroll", () => {

  fades.forEach(el => {

    if (el.getBoundingClientRect().top < window.innerHeight - 100) {
      el.classList.add("show");
    }

  });

});

// SHOW ANIMATION SAAT LOAD
window.addEventListener("load", () => {

  fades.forEach(el => {

    if (el.getBoundingClientRect().top < window.innerHeight - 100) {
      el.classList.add("show");
    }

  });v

});

// PARALLAX HERO
window.addEventListener("scroll", () => {

  document.querySelector(".hero").style.backgroundPositionY =
    window.scrollY * 0.5 + "px";

});