// invert toggle: switches light/dark with a circle reveal from the button and remembers the choice
const root = document.documentElement;
const calm = matchMedia("(prefers-reduced-motion: reduce)");

// flips the theme class and saves it
function applyToggle() {
  const dark = root.classList.toggle("dark");
  localStorage.setItem("theme", dark ? "dark" : "light");
}

// toggles the theme, animated where the browser supports view transitions
function toggleTheme(e) {
  if (!document.startViewTransition || calm.matches) return applyToggle();
  const box = e.currentTarget.getBoundingClientRect();
  const x = box.left + box.width / 2;
  const y = box.top + box.height / 2;
  const r = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y));
  const t = document.startViewTransition(applyToggle);
  t.ready.then(() => {
    root.animate(
      { clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${r}px at ${x}px ${y}px)`] },
      { duration: 550, easing: "cubic-bezier(0.65, 0, 0.35, 1)", pseudoElement: "::view-transition-new(root)" },
    );
  });
}

document.querySelectorAll("[data-theme-toggle]").forEach((btn) => btn.addEventListener("click", toggleTheme));
