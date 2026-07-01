const burgerButton = document.querySelector(".header__burger");
const mobileMenu = document.querySelector(".mobile-menu");

if (burgerButton && mobileMenu) {
  burgerButton.addEventListener("click", () => {
    const isOpen = burgerButton.getAttribute("aria-expanded") === "true";

    burgerButton.setAttribute("aria-expanded", String(!isOpen));
    mobileMenu.hidden = isOpen;
    document.body.classList.toggle("page_locked", !isOpen);
  });
}
