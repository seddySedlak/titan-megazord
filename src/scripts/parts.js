// parts list: hover photo on desktop, bottom sheet on touch
import gsap from "gsap";

const rows = document.querySelectorAll("[data-part]");
const photo = document.querySelector("[data-hover-photo]");
const photoImg = photo?.querySelector("img");
const sheet = document.getElementById("part-sheet");
const desktop = matchMedia("(min-width: 1024px) and (hover: hover)");

const moveX = photo && gsap.quickTo(photo, "x", { duration: 0.35, ease: "power3" });
const moveY = photo && gsap.quickTo(photo, "y", { duration: 0.35, ease: "power3" });

// shows the floating photo for a row
function showPhoto(row) {
  if (!desktop.matches || !row.dataset.img) return;
  photoImg.src = row.dataset.img;
  photo.dataset.show = "true";
}

// hides the floating photo
function hidePhoto() {
  if (photo) photo.dataset.show = "false";
}

// moves the floating photo next to the cursor and shows the row under it
function followCursor(e) {
  if (!desktop.matches || !photo) return;
  const row = e.target.closest?.("[data-part]");
  if (row) showPhoto(row);
  else hidePhoto();
  const size = 300;
  const x = e.clientX + 40 + size > innerWidth ? e.clientX - 40 - size : e.clientX + 40;
  const y = Math.min(Math.max(e.clientY - size / 2, 16), innerHeight - size - 16);
  moveX(x);
  moveY(y);
}

// fills the bottom sheet with a row and opens it
function openSheet(row) {
  sheet.querySelector("[data-sheet-label]").textContent = `${row.dataset.num} (${row.dataset.type})`;
  sheet.querySelector("[data-sheet-name]").textContent = row.dataset.name;
  const img = sheet.querySelector("[data-sheet-img]");
  img.src = row.dataset.img;
  img.parentElement.hidden = !row.dataset.img;
  img.alt = row.dataset.name;
  const link = sheet.querySelector("[data-sheet-link]");
  link.hidden = !row.dataset.link;
  link.href = row.dataset.link || "#";
  sheet.showModal();
}

rows.forEach((row) => {
  row.addEventListener("click", (e) => {
    if (desktop.matches) return;
    e.preventDefault();
    openSheet(row);
  });
});

addEventListener("mousemove", followCursor);
addEventListener("scroll", hidePhoto, { passive: true });
sheet?.querySelector("[data-sheet-close]").addEventListener("click", () => sheet.close());
sheet?.addEventListener("click", (e) => e.target === sheet && sheet.close());
