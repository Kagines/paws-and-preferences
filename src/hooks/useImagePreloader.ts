import { useEffect } from "react";
import type { Cat } from "../types";

// Preloads a batch of images by creating off-screen Image objects.
// The browser caches them so when the <img> tag renders, it's instant.
function preloadImage(url: string): Promise<void> {
  return new Promise((resolve) => {
    const img = new Image();
    img.onload = () => resolve();
    img.onerror = () => resolve(); // resolve anyway — don't block on failure
    img.src = url;
  });
}

export function useImagePreloader(cats: Cat[], current: number, ahead = 3) {
  useEffect(() => {
    // Preload the next `ahead` images from the current position
    const toPreload = cats.slice(current + 1, current + 1 + ahead);
    toPreload.forEach((cat) => preloadImage(cat.url));
  }, [cats, current, ahead]);
}
