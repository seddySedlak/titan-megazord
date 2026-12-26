// data helpers: members, totals, prices and product images
import { getCollection } from "astro:content";
import { getImage } from "astro:assets";

const images = import.meta.glob("/src/assets/products/**/*.webp", { eager: true, import: "default" });

// returns all members sorted by order
export async function getMembers() {
  const entries = await getCollection("members");
  return entries.map((e) => e.data).sort((a, b) => a.order - b.order);
}

// formats a price in czech crowns
export function formatPrice(value) {
  return new Intl.NumberFormat("cs-CZ").format(value) + " Kč";
}

// sums prices of a list of items
export function sumItems(items) {
  return items.reduce((total, item) => total + item.price, 0);
}

// counts all items of a member
export function countItems(member) {
  return member.sections.reduce((count, section) => count + section.items.length, 0);
}

// returns the current pc section of a member
export function currentPc(member) {
  return member.sections.find((s) => s.id === "current-pc") ?? member.sections[0];
}

// returns the short name of a part type in the current pc
export function shortPart(member, type) {
  const item = currentPc(member).items.find((i) => i.type === type);
  return item ? (item.short ?? item.name) : "";
}

// returns the imported image for an item
export function productImage(item) {
  return images[`/src/assets/products/${item.image}`];
}

// returns an optimized image url for an item
export async function productImageUrl(item, width = 640) {
  const src = productImage(item);
  if (!src) return "";
  const img = await getImage({ src, width, format: "webp" });
  return img.src;
}

// returns two-digit index number
export function pad(n) {
  return String(n).padStart(2, "0");
}
