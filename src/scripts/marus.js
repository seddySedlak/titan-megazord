// maruš peek: tab peeks out in steps as the cursor gets closer, click opens the looping clip
const peek = document.querySelector("[data-peek]");
const toggle = peek?.querySelector("[data-peek-toggle]");
const video = peek?.querySelector("[data-peek-video]");
const FAR = 640;
const NEAR = 120;

// sets how far the tab sticks out: 0 hidden, 1 a bit, 2 more, 3 fully
function setStage(stage) {
  peek.dataset.stage = String(stage);
}

// distance from the cursor to the tab's slot at the right edge
function distance(x, y) {
  const box = toggle.getBoundingClientRect();
  const dx = Math.max(0, innerWidth - box.width - x);
  const dy = Math.max(0, box.top - y, y - box.bottom);
  return Math.hypot(dx, dy);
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
    setStage(0);
  }
}

if (peek) {
  document.addEventListener("mousemove", (e) => {
    if (peek.dataset.open === "true") return;
    const d = distance(e.clientX, e.clientY);
    setStage(d === 0 && e.clientX >= innerWidth - toggle.offsetWidth ? 3 : d < NEAR ? 2 : d < FAR ? 1 : 0);
  });
  document.documentElement.addEventListener("mouseleave", () => peek.dataset.open !== "true" && setStage(0));
  toggle.addEventListener("click", (e) => (e.stopPropagation(), setOpen(true)));
  peek.querySelector(".peek-panel").addEventListener("click", () => setOpen(false));
  document.addEventListener("click", (e) => !peek.contains(e.target) && peek.dataset.open === "true" && setOpen(false));
  document.addEventListener("keydown", (e) => e.key === "Escape" && peek.dataset.open === "true" && setOpen(false));
}
