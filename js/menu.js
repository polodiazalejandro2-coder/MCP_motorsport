const menuButton = document.querySelector(".menu-toggle");
const navigation = menuButton.closest("nav");

navigation.classList.add("nav-ready");

menuButton.addEventListener("click", () => {
    const isOpen = menuButton.getAttribute("aria-expanded") === "true";
    menuButton.setAttribute("aria-expanded", String(!isOpen));
});