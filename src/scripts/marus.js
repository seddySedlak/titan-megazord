// maruš peek: plays the clip while the tab is open
const peek = document.querySelector("[data-peek]");
const toggle = peek?.querySelector("[data-peek-toggle]");
const video = peek?.querySelector("[data-peek-video]");
const calm = matchMedia("(prefers-reduced-motion: reduce)");

// opens or closes the tab and plays or pauses the clip
function setOpen(open) {
  peek.dataset.open = String(open);
  toggle.setAttribute("aria-expanded", String(open));
  if (open && !calm.matches) video.play().catch(() => {});
  else video.pause();
}

if (peek) {
  peek.addEventListener("mouseenter", () => setOpen(true));
  peek.addEventListener("mouseleave", () => setOpen(false));
  toggle.addEventListener("click", () => setOpen(peek.dataset.open !== "true"));
  document.addEventListener("click", (e) => !peek.contains(e.target) && peek.dataset.open === "true" && setOpen(false));
  document.addEventListener("keydown", (e) => e.key === "Escape" && setOpen(false));
}
