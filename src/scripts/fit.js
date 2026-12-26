// fits big one-line headings to the width of their container
const items = document.querySelectorAll("[data-fit]");

// scales one element so its text fills the parent width
function fit(el) {
  el.style.fontSize = "";
  const available = el.parentElement.clientWidth - parseFloat(getComputedStyle(el.parentElement).paddingLeft) - parseFloat(getComputedStyle(el.parentElement).paddingRight);
  const size = parseFloat(getComputedStyle(el).fontSize);
  el.style.fontSize = (size * available) / el.scrollWidth + "px";
  el.dataset.fitted = "";
}

// fits all marked elements
function fitAll() {
  items.forEach(fit);
}

document.fonts.ready.then(fitAll);
addEventListener("resize", fitAll);
