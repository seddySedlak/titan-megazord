// maruš peek: tab grows in when the cursor nears the right edge, click opens the looping clip
const peek = document.querySelector("[data-peek]");
const toggle = peek?.querySelector("[data-peek-toggle]");
const video = peek?.querySelector("[data-peek-video]");
const EDGE = 80;

// shows or hides the small tab
function setNear(near) {
  peek.dataset.near = String(near);
}

// opens or closes the clip panel
function setOpen(open) {
  peek.dataset.open = String(open);
  toggle.setAttribute("aria-expanded", String(open));
  if (open) {
    video.currentTime = 0;
    video.play().catch(() => {});
  } else {
    video.pause();
    setNear(false);
  }
}

if (peek) {
  document.addEventListener("mousemove", (e) => {
    if (peek.dataset.open === "true") return;
    setNear(e.clientX > innerWidth - EDGE || toggle.matches(":hover"));
  });
  document.documentElement.addEventListener("mouseleave", () => peek.dataset.open !== "true" && setNear(false));
  toggle.addEventListener("focus", () => setNear(true));
  toggle.addEventListener("blur", () => peek.dataset.open !== "true" && setNear(false));
  toggle.addEventListener("click", (e) => (e.stopPropagation(), setOpen(true)));
  peek.querySelector(".peek-panel").addEventListener("click", () => setOpen(false));
  document.addEventListener("click", (e) => !peek.contains(e.target) && peek.dataset.open === "true" && setOpen(false));
  document.addEventListener("keydown", (e) => e.key === "Escape" && peek.dataset.open === "true" && setOpen(false));
}
