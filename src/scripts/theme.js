// invert toggle: switches light/dark and remembers the choice
const root = document.documentElement;

// flips the theme and saves it
function toggleTheme() {
  const dark = root.classList.toggle("dark");
  localStorage.setItem("theme", dark ? "dark" : "light");
}

document.querySelectorAll("[data-theme-toggle]").forEach((btn) => btn.addEventListener("click", toggleTheme));
