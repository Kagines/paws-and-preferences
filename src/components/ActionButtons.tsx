import { X, Heart, RotateCcw } from "lucide-react";

interface Props {
  onLike: () => void;
  onDislike: () => void;
  onUndo: () => void;
  canUndo: boolean;
  likedCount: number;
  dislikedCount: number;
}

export default function ActionButtons({
  onLike,
  onDislike,
  onUndo,
  canUndo,
}: Props) {
  return (
    <div className="flex items-center gap-6 py-5">
      <button
        onClick={onDislike}
        aria-label="Pass"
        className="w-16 h-16 rounded-full bg-white shadow-lg flex items-center justify-center
          text-rose-400 hover:shadow-rose-200 hover:scale-105 active:scale-95
          transition-all duration-150 focus:outline-none focus-visible:ring-2 focus-visible:ring-rose-300"
      >
        <X size={28} strokeWidth={2.5} />
      </button>

      <button
        onClick={onUndo}
        disabled={!canUndo}
        aria-label="Undo last swipe"
        className="w-12 h-12 rounded-full bg-white shadow-md flex items-center justify-center
          text-purple-400 hover:scale-105 active:scale-95 disabled:opacity-30
          disabled:cursor-not-allowed transition-all duration-150
          focus:outline-none focus-visible:ring-2 focus-visible:ring-purple-300"
      >
        <RotateCcw size={20} />
      </button>

      <button
        onClick={onLike}
        aria-label="Like"
        className="w-16 h-16 rounded-full bg-white shadow-lg flex items-center justify-center
          text-emerald-400 hover:shadow-emerald-200 hover:scale-105 active:scale-95
          transition-all duration-150 focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-300"
      >
        <Heart size={28} strokeWidth={2.5} />
      </button>
    </div>
  );
}
