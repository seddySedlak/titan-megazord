// mobile menu: full-screen dialog
const menu = document.getElementById("mobile-menu");

// opens the menu
function openMenu() {
  menu?.showModal();
}

// closes the menu
function closeMenu() {
  menu?.close();
}

document.querySelector("[data-menu-open]")?.addEventListener("click", openMenu);
document.querySelector("[data-menu-close]")?.addEventListener("click", closeMenu);
document.querySelectorAll("[data-menu-link]").forEach((link) => link.addEventListener("click", closeMenu));
matchMedia("(min-width: 1024px)").addEventListener("change", (e) => e.matches && closeMenu());
