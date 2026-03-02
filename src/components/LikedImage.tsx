import { useRef, useState } from "react";
import type { Cat } from "../types";

interface Props {
  cat: Cat;
}

function getFallback(cat: Cat, attempt: number): string {
  // Strip query params and try a cleaner URL on each retry
  const fallbacks = [
    `https://cataas.com/cat/${cat.tag}?width=300&height=300&s=${cat.id}`,
    `https://cataas.com/cat?width=300&height=300&s=${cat.id}`,
    `https://cataas.com/cat/cute?width=300&height=300&s=${cat.id}`,
  ];
  return fallbacks[attempt] ?? fallbacks[fallbacks.length - 1];
}

export default function LikedImage({ cat }: Props) {
  const [src, setSrc] = useState(cat.url);
  const [loaded, setLoaded] = useState(false);
  const [failed, setFailed] = useState(false);
  const retryCount = useRef(0);
  const MAX_RETRIES = 3;

  function handleError() {
    if (retryCount.current < MAX_RETRIES) {
      // Small delay before retry so we don't hammer the API
      const attempt = retryCount.current;
      retryCount.current += 1;
      setTimeout(() => {
        setSrc(getFallback(cat, attempt));
      }, attempt * 800); // 0ms, 800ms, 1600ms — staggered backoff
    } else {
      setFailed(true);
    }
  }

  if (failed) {
    return (
      <div
        className="w-full h-full flex items-center justify-center
        bg-gradient-to-br from-purple-100 to-pink-100"
      >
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
            d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586
            a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0
            00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"
          />
        </svg>
      </div>
    );
  }

  return (
    <div className="relative w-full h-full">
      {/* Shimmer while loading */}
      {!loaded && (
        <div
          className="absolute inset-0 overflow-hidden
          bg-gradient-to-br from-purple-100 to-pink-50"
        >
          <div
            className="absolute inset-0 -translate-x-full
            animate-[shimmer_1.4s_infinite]
            bg-gradient-to-r from-transparent via-white/60 to-transparent"
          />
        </div>
      )}
      <img
        src={src}
        alt={cat.name}
        loading="lazy"
        onLoad={() => setLoaded(true)}
        onError={handleError}
        className={`w-full h-full object-cover transition-opacity duration-500
          ${loaded ? "opacity-100" : "opacity-0"}`}
      />
    </div>
  );
}
