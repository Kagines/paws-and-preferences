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

function getFallbackUrl(cat: Cat, attempt: number): string {
  const fallbacks = [
    `https://cataas.com/cat?width=500&height=500&retry=${cat.id}&t=${Date.now()}`,
    `https://cataas.com/cat/cute?width=500&height=500&retry2=${cat.id}`,
  ];
  return fallbacks[attempt] ?? fallbacks[fallbacks.length - 1];
}

// Inner component that gets fully remounted when cat changes via key prop
// This avoids calling setState inside useEffect to reset image state
function SwipeCardInner(
  { cat, stackOffset, isTop, onSwipeLeft, onSwipeRight }: Props,
  ref: React.ForwardedRef<SwipeCardHandle>,
) {
  const [imgLoaded, setImgLoaded] = useState(false);
  const [imgSrc, setImgSrc] = useState(cat.url);
  const [loadFailed, setLoadFailed] = useState(false);
  const retryCount = useRef(0);
  const MAX_RETRIES = 2;

  const { cardRef, onStart, onMove, onEnd } = useSwipe({
    onSwipeLeft,
    onSwipeRight,
  });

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
    if (retryCount.current < MAX_RETRIES) {
      retryCount.current += 1;
      setImgSrc(getFallbackUrl(cat, retryCount.current - 1));
    } else {
      setLoadFailed(true);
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

      {/* Image area */}
      <div className="relative w-full h-[380px] bg-gradient-to-br from-purple-100 to-pink-100">
        {/* Shimmer skeleton */}
        {!imgLoaded && !loadFailed && (
          <div className="absolute inset-0 overflow-hidden">
            <div className="w-full h-full bg-gradient-to-br from-purple-100 to-pink-50" />
            <div
              className="absolute inset-0 -translate-x-full animate-[shimmer_1.4s_infinite]
                bg-gradient-to-r from-transparent via-white/60 to-transparent"
            />
          </div>
        )}

        {/* Failed state */}
        {loadFailed && (
          <div
            className="absolute inset-0 flex flex-col items-center justify-center gap-3
            bg-gradient-to-br from-purple-50 to-pink-50"
          >
            <div className="w-16 h-16 rounded-full bg-purple-100 flex items-center justify-center">
              <svg
                className="w-8 h-8 text-purple-300"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={1.5}
                  d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828
                  0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"
                />
              </svg>
            </div>
            <p className="text-sm text-purple-300 font-medium">
              Image unavailable
            </p>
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
}

// Wrap with forwardRef and export — key prop on this component in CardStack
// will cause a full remount when the cat changes, resetting all state cleanly
const SwipeCard = forwardRef<SwipeCardHandle, Props>(SwipeCardInner);
export default SwipeCard;
