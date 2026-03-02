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
  const seed = Date.now();
  return NAMES.map((name, i) => ({
    id: i,
    url: `https://cataas.com/cat/${TAGS[i]}?width=500&height=500&t=${seed}_${i}`,
    name,
    tag: TAGS[i],
  }));
}
