import { useCallback, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import CardStack from "./components/CardStack";
import ActionButtons from "./components/ActionButtons";
import ProgressBar from "./components/ProgressBar";
import Summary from "./components/Summary";
import MatchOverlay from "./components/MatchOverlay";
import { type SwipeCardHandle } from "./components/SwipeCard";
import { useAppReducer } from "./hooks/useAppReducer";
import { useHaptics } from "./hooks/useHaptics";
import { useImagePreloader } from "./hooks/useImagePreloader";
import { TOTAL_CATS, preloadAllCats } from "./utils/cats";
import type { SwipeDirection } from "./types";

const MATCH_FLASH_MS = 800;

export default function App() {
  const [state, dispatch] = useAppReducer();
  const { vibrate } = useHaptics();
  const topCardRef = useRef<SwipeCardHandle | null>(null);
  const [matchName, setMatchName] = useState<string | null>(null);

  // Preload all images immediately when app mounts
  useState(() => preloadAllCats(state.cats));

  // Also preload the next 3 ahead of current position as user swipes
  useImagePreloader(state.cats, state.current, 3);

  const swipe = useCallback(
    (dir: SwipeDirection) => {
      const cat = state.cats[state.current];
      if (!cat) return;

      topCardRef.current?.flyOut(dir);
      vibrate(dir === "like" ? [10, 50, 10] : 8);

      if (dir === "like") {
        setMatchName(cat.name);
        setTimeout(() => setMatchName(null), MATCH_FLASH_MS);
      }

      dispatch({ type: "SWIPE", direction: dir });

      const isLast = state.current + 1 >= state.cats.length;
      if (isLast) setTimeout(() => dispatch({ type: "FINISH" }), 400);
    },
    [state.cats, state.current, dispatch, vibrate],
  );

  const undo = useCallback(() => {
    dispatch({ type: "UNDO" });
    vibrate(5);
  }, [dispatch, vibrate]);

  const restart = useCallback(() => {
    dispatch({ type: "RESTART" });
  }, [dispatch]);

  return (
    <div className="min-h-screen bg-[#fdf4ff] flex justify-center">
      <div className="flex flex-col items-center w-full max-w-md min-h-screen">
        <MatchOverlay catName={matchName} />

        <AnimatePresence mode="wait">
          {state.done ? (
            <Summary
              key="summary"
              liked={state.liked}
              total={TOTAL_CATS}
              onRestart={restart}
            />
          ) : (
            <motion.div
              key={`session-${state.sessionKey}`}
              className="flex flex-col items-center w-full flex-1"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0, y: -16 }}
              transition={{ duration: 0.3 }}
            >
              <header className="w-full flex items-center justify-between px-6 pt-5 pb-2">
                <span
                  className="text-xl font-black bg-gradient-to-r from-pink-500 to-purple-500
                  bg-clip-text text-transparent tracking-tight"
                >
                  Paws &amp; Prefs
                </span>
                <ProgressBar current={state.current} total={TOTAL_CATS} />
              </header>

              <div className="flex-1 w-full px-4 flex items-center">
                <CardStack
                  key={state.sessionKey}
                  cats={state.cats}
                  current={state.current}
                  onSwipe={swipe}
                  topCardRef={topCardRef}
                />
              </div>

              <p className="text-xs text-gray-400 pb-1 select-none tracking-wide">
                ← pass &nbsp;·&nbsp; like →
              </p>

              <ActionButtons
                onLike={() => swipe("like")}
                onDislike={() => swipe("dislike")}
                onUndo={undo}
                canUndo={state.history.length > 0}
                likedCount={state.liked.length}
                dislikedCount={state.disliked.length}
              />
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
