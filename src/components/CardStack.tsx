import { useEffect } from "react";
import SwipeCard, { type SwipeCardHandle } from "./SwipeCard";
import type { Cat, SwipeDirection } from "../types";

interface Props {
  cats: Cat[];
  current: number;
  onSwipe: (dir: SwipeDirection) => void;
  topCardRef?: React.RefObject<SwipeCardHandle | null>;
}

export default function CardStack({
  cats,
  current,
  onSwipe,
  topCardRef,
}: Props) {
  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight") onSwipe("like");
      if (e.key === "ArrowLeft") onSwipe("dislike");
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [onSwipe]);

  const visibleCards = [0, 1, 2]
    .map((offset) => ({ cat: cats[current + offset], offset }))
    .filter(({ cat }) => Boolean(cat))
    .reverse();

  return (
    <div className="relative w-full h-[460px]">
      {visibleCards.map(({ cat, offset }) => (
        <SwipeCard
          key={cat.id}
          ref={offset === 0 ? topCardRef : undefined}
          cat={cat}
          stackOffset={offset as 0 | 1 | 2}
          isTop={offset === 0}
          onSwipeLeft={() => onSwipe("dislike")}
          onSwipeRight={() => onSwipe("like")}
        />
      ))}
    </div>
  );
}
