import {
  useEffect,
  useRef,
  useState,
  useImperativeHandle,
  forwardRef,
} from "react";
import type { Cat } from "../types";
import { useSwipe } from "../hooks/useSwipe";

export interface SwipeCardHandle {
  flyOut: (dir: "like" | "dislike") => void;
}

interface Props {
  cat: Cat;
  stackOffset: 0 | 1 | 2;
  isTop: boolean;
  onSwipeLeft: () => void;
  onSwipeRight: () => void;
}

const STACK_CLASS: Record<number, string> = {
  0: "scale-100 translate-y-0 z-10",
  1: "scale-[0.95] translate-y-4 z-[5] pointer-events-none",
  2: "scale-[0.90] translate-y-8 z-[1] pointer-events-none",
};

const SwipeCard = forwardRef<SwipeCardHandle, Props>(function SwipeCard(
  { cat, stackOffset, isTop, onSwipeLeft, onSwipeRight },
  ref,
) {
  const [imgLoaded, setImgLoaded] = useState(false);
  const [imgSrc, setImgSrc] = useState(cat.url);
  const hasRetried = useRef(false);

  const { cardRef, onStart, onMove, onEnd } = useSwipe({
    onSwipeLeft,
    onSwipeRight,
  });

  // Expose flyOut to parent so buttons can trigger an animated swipe
  useImperativeHandle(ref, () => ({
    flyOut(dir: "like" | "dislike") {
      const el = cardRef.current;
      if (!el) return;
      const likeEl = el.querySelector<HTMLElement>('[data-stamp="like"]');
      const nopeEl = el.querySelector<HTMLElement>('[data-stamp="nope"]');
      if (likeEl) likeEl.style.opacity = dir === "like" ? "1" : "0";
      if (nopeEl) nopeEl.style.opacity = dir === "dislike" ? "1" : "0";
      el.style.transition = "transform 0.4s ease-in, opacity 0.4s";
      el.style.transform =
        dir === "like"
          ? "translateX(150%) rotate(30deg)"
          : "translateX(-150%) rotate(-30deg)";
      el.style.opacity = "0";
    },
  }));

  useEffect(() => {
    if (!isTop) return;
    const el = cardRef.current;
    if (!el) return;
    el.addEventListener("mousemove", onMove);
    el.addEventListener("mouseup", onEnd);
    el.addEventListener("mouseleave", onEnd);
    el.addEventListener("touchmove", onMove, { passive: false });
    el.addEventListener("touchend", onEnd);
    return () => {
      el.removeEventListener("mousemove", onMove);
      el.removeEventListener("mouseup", onEnd);
      el.removeEventListener("mouseleave", onEnd);
      el.removeEventListener("touchmove", onMove);
      el.removeEventListener("touchend", onEnd);
    };
  }, [isTop, onMove, onEnd, cardRef]);

  function handleError() {
    if (!hasRetried.current) {
      hasRetried.current = true;
      setImgSrc(`https://cataas.com/cat?width=500&height=500&retry=${cat.id}`);
    }
  }

  return (
    <div
      ref={isTop ? cardRef : undefined}
      className={`absolute w-full rounded-3xl overflow-hidden bg-white shadow-2xl
        transition-[transform,box-shadow] duration-300
        ${STACK_CLASS[stackOffset]}
        ${isTop ? "cursor-grab active:cursor-grabbing" : ""}`}
      onMouseDown={isTop ? onStart : undefined}
      onTouchStart={isTop ? onStart : undefined}
    >
      {/* LIKE stamp */}
      <div
        data-stamp="like"
        className="absolute top-9 right-6 z-20 opacity-0 border-[4px] border-emerald-400
          text-emerald-400 text-3xl font-black px-4 py-1.5 rounded-xl tracking-widest -rotate-12"
      >
        LIKE
      </div>

      {/* NOPE stamp */}
      <div
        data-stamp="nope"
        className="absolute top-9 left-6 z-20 opacity-0 border-[4px] border-rose-400
          text-rose-400 text-3xl font-black px-4 py-1.5 rounded-xl tracking-widest rotate-12"
      >
        NOPE
      </div>

      {/* Image */}
      <div className="relative w-full h-[380px] bg-gradient-to-br from-purple-100 to-pink-100">
        {!imgLoaded && (
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="w-full h-full bg-gradient-to-br from-purple-100 to-pink-100 animate-pulse" />
          </div>
        )}
        <img
          src={imgSrc}
          alt={cat.name}
          draggable={false}
          onLoad={() => setImgLoaded(true)}
          onError={handleError}
          className={`w-full h-full object-cover transition-opacity duration-500
            ${imgLoaded ? "opacity-100" : "opacity-0"}`}
        />
      </div>

      {/* Footer */}
      <div className="flex items-center justify-between px-5 py-4 bg-white">
        <span className="text-xl font-extrabold text-gray-800">{cat.name}</span>
        <span className="text-xs font-semibold bg-purple-100 text-purple-600 px-3 py-1 rounded-full">
          #{cat.tag}
        </span>
      </div>
    </div>
  );
});

export default SwipeCard;
