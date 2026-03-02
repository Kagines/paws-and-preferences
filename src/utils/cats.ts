import type { Cat } from "../types";

const TAGS = [
  "cute",
  "kitten",
  "funny",
  "orange",
  "white",
  "black",
  "fluffy",
  "tabby",
  "silly",
  "tiny",
  "sleepy",
  "grumpy",
  "playful",
  "chonk",
  "floof",
];

const NAMES = [
  "Mochi",
  "Biscuit",
  "Noodle",
  "Pebble",
  "Dumpling",
  "Sushi",
  "Waffles",
  "Pudding",
  "Marshmallow",
  "Jellybean",
  "Pretzel",
  "Nacho",
  "Sprinkle",
  "Tofu",
  "Churro",
];

export const TOTAL_CATS = 15;

export function generateCats(): Cat[] {
  // Use a stable per-session seed per cat instead of Date.now()
  // so the URL stays the same within a session (browser can cache it)
  // but differs between sessions (user gets fresh cats each time)
  const session = Math.floor(Math.random() * 1_000_000);
  return NAMES.map((name, i) => ({
    id: i,
    url: `https://cataas.com/cat/${TAGS[i]}?width=500&height=500&s=${session + i}`,
    name,
    tag: TAGS[i],
  }));
}

export function preloadAllCats(cats: Cat[]) {
  cats.forEach((cat) => {
    const img = new Image();
    img.src = cat.url;
  });
}
