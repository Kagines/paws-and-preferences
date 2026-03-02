import { motion, AnimatePresence } from "framer-motion";

interface Props {
  catName: string | null;
}

export default function MatchOverlay({ catName }: Props) {
  return (
    <AnimatePresence>
      {catName && (
        <motion.div
          className="fixed inset-0 z-50 flex flex-col items-center justify-center
            bg-gradient-to-br from-pink-500/80 to-purple-500/80 backdrop-blur-sm
            pointer-events-none"
          initial={{ opacity: 0, scale: 1.1 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.95 }}
          transition={{ duration: 0.25 }}
        >
          <motion.div
            initial={{ y: 30, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: -20, opacity: 0 }}
            transition={{ type: "spring", stiffness: 300, damping: 22 }}
            className="text-center"
          >
            <div className="text-6xl mb-3">💕</div>
            <h2 className="text-4xl font-black text-white tracking-tight drop-shadow">
              It's a match!
            </h2>
            <p className="text-white/90 text-lg font-semibold mt-1">
              You liked {catName}
            </p>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
