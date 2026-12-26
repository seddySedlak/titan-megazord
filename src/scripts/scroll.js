// scroll effects: hero dims under the sliding content, footer slides over the blurred content
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const heroDim = document.querySelector("[data-hero-dim]");
const sections = document.querySelector("[data-sections]");
const sectionsDim = document.querySelector("[data-sections-dim]");
const footer = document.querySelector("[data-footer]");
const mm = gsap.matchMedia();

// keeps the content stuck with its bottom at the bottom of the screen, so the footer can cover it
function stickBottom() {
  sections.style.top = Math.min(0, innerHeight - sections.offsetHeight) + "px";
  ScrollTrigger.refresh();
}

// darkens the pinned hero while the content covers it
function dimHero() {
  gsap.to(heroDim, {
    opacity: 0.35,
    ease: "none",
    scrollTrigger: { start: 0, end: () => sections.offsetTop, scrub: true },
  });
}

// blurs and darkens the content while the footer slides over it
function blurUnderFooter() {
  const scroll = { trigger: footer, start: "top bottom", end: "top top", scrub: true };
  gsap.to(sections, { filter: "blur(6px)", ease: "none", scrollTrigger: scroll });
  gsap.to(sectionsDim, { opacity: 0.15, ease: "none", scrollTrigger: { ...scroll } });
}

if (sections && footer) {
  stickBottom();
  new ResizeObserver(stickBottom).observe(sections);
  addEventListener("resize", stickBottom);
  document.fonts.ready.then(stickBottom);
  mm.add("(prefers-reduced-motion: no-preference)", dimHero);
  mm.add("(min-width: 1024px) and (prefers-reduced-motion: no-preference)", blurUnderFooter);
}
