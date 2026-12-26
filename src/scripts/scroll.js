// scroll effects: hero dims under the sliding sections, footer slides over a blurred last section
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const hero = document.querySelector("[data-hero]");
const heroDim = document.querySelector("[data-hero-dim]");
const sections = document.querySelector("[data-sections]");
const sectionsDim = document.querySelector("[data-sections-dim]");
const footer = document.querySelector("[data-footer]");
const mm = gsap.matchMedia();

// darkens the pinned hero while the sections cover it
function dimHero() {
  gsap.to(heroDim, {
    opacity: 0.35,
    ease: "none",
    scrollTrigger: { start: 0, end: () => sections.offsetTop, scrub: true },
  });
}

// pins the sections at the bottom and blurs them while the footer slides over
function footerOver() {
  ScrollTrigger.create({ trigger: sections, start: "bottom bottom", end: () => "+=" + footer.offsetHeight, pin: true, pinSpacing: false });
  gsap.to(sections, {
    filter: "blur(6px)",
    ease: "none",
    scrollTrigger: { trigger: footer, start: "top bottom", end: "top top", scrub: true },
  });
  gsap.to(sectionsDim, {
    opacity: 0.15,
    ease: "none",
    scrollTrigger: { trigger: footer, start: "top bottom", end: "top top", scrub: true },
  });
}

if (hero && sections && footer) {
  mm.add("(min-width: 1024px) and (prefers-reduced-motion: no-preference)", () => {
    dimHero();
    footerOver();
  });
  mm.add("(max-width: 1023px) and (prefers-reduced-motion: no-preference)", dimHero);
  document.fonts.ready.then(() => ScrollTrigger.refresh());
  document.querySelectorAll("details").forEach((d) => d.addEventListener("toggle", () => ScrollTrigger.refresh()));
}
