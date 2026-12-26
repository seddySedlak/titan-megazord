// mobile menu: full-screen dialog that reveals from the top with staggered links
import gsap from "gsap";

const menu = document.getElementById("mobile-menu");
const icon = menu?.querySelector("[data-menu-icon]");
const items = menu ? [...menu.querySelectorAll("[data-menu-link]"), menu.querySelector("[data-menu-fade]")] : [];
const calm = matchMedia("(prefers-reduced-motion: reduce)");
let closing = false;

// opens the menu with a reveal and staggered links
function openMenu() {
  menu.showModal();
  if (calm.matches) return icon.classList.add("is-x");
  gsap.killTweensOf([menu, ...items]);
  gsap
    .timeline()
    .fromTo(menu, { clipPath: "inset(0 0 100% 0)" }, { clipPath: "inset(0 0 0% 0)", duration: 0.5, ease: "power3.inOut" })
    .add(() => icon.classList.add("is-x"), "-=0.25")
    .fromTo(items, { y: 40, opacity: 0 }, { y: 0, opacity: 1, duration: 0.5, stagger: 0.06, ease: "power3.out" }, "-=0.2");
}

// closes the menu with the reverse animation
function closeMenu() {
  if (!menu?.open || closing) return;
  icon.classList.remove("is-x");
  if (calm.matches) return menu.close();
  closing = true;
  gsap
    .timeline({ onComplete: () => ((closing = false), menu.close()) })
    .to(items, { y: -16, opacity: 0, duration: 0.2, stagger: 0.03, ease: "power2.in" })
    .to(menu, { clipPath: "inset(0 0 100% 0)", duration: 0.4, ease: "power3.inOut" }, "-=0.05");
}

if (menu) {
  document.querySelector("[data-menu-open]")?.addEventListener("click", openMenu);
  menu.querySelector("[data-menu-close]")?.addEventListener("click", closeMenu);
  menu.querySelectorAll("[data-menu-link]").forEach((link) => link.addEventListener("click", closeMenu));
  menu.addEventListener("cancel", (e) => (e.preventDefault(), closeMenu()));
  matchMedia("(min-width: 1024px)").addEventListener("change", (e) => e.matches && menu.close());
}
