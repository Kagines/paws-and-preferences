import { X, Heart, RotateCcw } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

interface Props {
  onLike: () => void;
  onDislike: () => void;
  onUndo: () => void;
  canUndo: boolean;
  likedCount: number;
  dislikedCount: number;
}

function AnimatedCount({ value }: { value: number }) {
  return (
    <AnimatePresence mode="popLayout">
      <motion.span
        key={value}
        initial={{ y: -10, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        exit={{ y: 10, opacity: 0 }}
        transition={{ type: "spring", stiffness: 400, damping: 20 }}
        className="inline-block tabular-nums w-4 text-center"
      >
        {value}
      </motion.span>
    </AnimatePresence>
  );
}

export default function ActionButtons({
  onLike,
  onDislike,
  onUndo,
  canUndo,
  likedCount,
  dislikedCount,
}: Props) {
  return (
    <div className="flex flex-col items-center gap-2 pb-5">
      {/* Animated counters */}
      <div className="flex gap-10 text-sm font-semibold h-5 overflow-hidden">
        <span className="flex items-center gap-1 text-rose-400">
          <X size={12} strokeWidth={3} />
          <AnimatedCount value={dislikedCount} />
        </span>
        <span className="flex items-center gap-1 text-emerald-500">
          <Heart size={12} strokeWidth={3} />
          <AnimatedCount value={likedCount} />
        </span>
      </div>

      {/* Buttons */}
      <div className="flex items-center gap-6 pt-1">
        <motion.button
          onClick={onDislike}
          aria-label="Pass"
          whileTap={{ scale: 0.88 }}
          className="w-16 h-16 rounded-full bg-white shadow-lg flex items-center justify-center
            text-rose-400 focus:outline-none focus-visible:ring-2 focus-visible:ring-rose-300"
        >
          <X size={28} strokeWidth={2.5} />
        </motion.button>

        <motion.button
          onClick={onUndo}
          disabled={!canUndo}
          aria-label="Undo last swipe"
          whileTap={{ scale: 0.88 }}
          className="w-12 h-12 rounded-full bg-white shadow-md flex items-center justify-center
            text-purple-400 disabled:opacity-30 disabled:cursor-not-allowed
            focus:outline-none focus-visible:ring-2 focus-visible:ring-purple-300"
        >
          <RotateCcw size={20} />
        </motion.button>

        <motion.button
          onClick={onLike}
          aria-label="Like"
          whileTap={{ scale: 0.88 }}
          className="w-16 h-16 rounded-full bg-white shadow-lg flex items-center justify-center
            text-emerald-400 focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-300"
        >
          <Heart size={28} strokeWidth={2.5} />
        </motion.button>
      </div>
    </div>
  );
}
