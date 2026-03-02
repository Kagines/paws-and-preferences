import { useRef, useCallback } from "react";

interface UseSwipeOptions {
  onSwipeLeft: () => void;
  onSwipeRight: () => void;
  threshold?: number;
  velocityThreshold?: number;
}

export function useSwipe({
  onSwipeLeft,
  onSwipeRight,
  threshold = 80,
  velocityThreshold = 0.5,
}: UseSwipeOptions) {
  const cardRef = useRef<HTMLDivElement>(null);
  const startX = useRef(0);
  const startY = useRef(0);
  const startTime = useRef(0);
  const currentX = useRef(0);
  const isDragging = useRef(false);

  const getPoint = (e: MouseEvent | TouchEvent) =>
    "touches" in e ? e.touches[0] : e;

  const onMove = useCallback(
    (e: MouseEvent | TouchEvent) => {
      if (!isDragging.current || !cardRef.current) return;
      if (e.cancelable) e.preventDefault();

      const pt = getPoint(e);
      currentX.current = pt.clientX - startX.current;
      const dy = pt.clientY - startY.current;
      const rotate = currentX.current * 0.08;

      cardRef.current.style.transform = `translateX(${currentX.current}px) translateY(${dy * 0.25}px) rotate(${rotate}deg)`;

      const ratio = Math.min(Math.abs(currentX.current) / threshold, 1);
      const likeEl = cardRef.current.querySelector<HTMLElement>(
        '[data-stamp="like"]',
      );
      const nopeEl = cardRef.current.querySelector<HTMLElement>(
        '[data-stamp="nope"]',
      );
      if (likeEl)
        likeEl.style.opacity = String(currentX.current > 0 ? ratio : 0);
      if (nopeEl)
        nopeEl.style.opacity = String(currentX.current < 0 ? ratio : 0);
    },
    [threshold],
  );

  const onEnd = useCallback(() => {
    if (!isDragging.current || !cardRef.current) return;
    isDragging.current = false;

    const elapsed = Date.now() - startTime.current;
    const velocity = Math.abs(currentX.current) / elapsed; // px per ms
    const isFlick = velocity > velocityThreshold;

    if (currentX.current > threshold || (isFlick && currentX.current > 0)) {
      onSwipeRight();
    } else if (
      currentX.current < -threshold ||
      (isFlick && currentX.current < 0)
    ) {
      onSwipeLeft();
    } else {
      cardRef.current.style.transition =
        "transform 0.4s cubic-bezier(.175,.885,.32,1.275)";
      cardRef.current.style.transform = "";
      const likeEl = cardRef.current.querySelector<HTMLElement>(
        '[data-stamp="like"]',
      );
      const nopeEl = cardRef.current.querySelector<HTMLElement>(
        '[data-stamp="nope"]',
      );
      if (likeEl) likeEl.style.opacity = "0";
      if (nopeEl) nopeEl.style.opacity = "0";
    }
  }, [threshold, velocityThreshold, onSwipeLeft, onSwipeRight]);

  const onStart = useCallback((e: React.MouseEvent | React.TouchEvent) => {
    const pt =
      "touches" in e.nativeEvent ? e.nativeEvent.touches[0] : e.nativeEvent;
    startX.current = pt.clientX;
    startY.current = pt.clientY;
    startTime.current = Date.now();
    currentX.current = 0;
    isDragging.current = true;
    if (cardRef.current) cardRef.current.style.transition = "none";
  }, []);

  return { cardRef, onStart, onMove, onEnd };
}
