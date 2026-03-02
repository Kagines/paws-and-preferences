import { useMemo } from "react";
import { motion } from "framer-motion";
import { RefreshCw, Share2, Heart, X, PawPrint } from "lucide-react";
import type { Cat } from "../types";
import LikedImage from "./LikedImage";

interface Props {
  liked: Cat[];
  total: number;
  onRestart: () => void;
}

interface Personality {
  emoji: string;
  title: string;
  sub: string;
}

function getPersonality(pct: number): Personality {
  if (pct >= 80)
    return {
      emoji: "😻",
      title: "Total Cat Person!",
      sub: "You love almost every kitty you saw",
    };
  if (pct >= 50)
    return {
      emoji: "😺",
      title: "Certified Cat Fan!",
      sub: "More than half these cats won your heart",
    };
  if (pct >= 20)
    return {
      emoji: "😸",
      title: "Selective Swiper",
      sub: "You know exactly what kind of cat you like",
    };
  return {
    emoji: "🙀",
    title: "Tough Crowd!",
    sub: "These cats didn't quite win you over — yet",
  };
}

const containerVariants = {
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: { staggerChildren: 0.07 } },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20, scale: 0.9 },
  show: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { type: "spring" as const, stiffness: 300, damping: 24 },
  },
};

const stats = (liked: number, total: number) => [
  {
    label: "Liked",
    value: liked,
    color: "text-emerald-500",
    icon: <Heart size={13} className="text-emerald-500" />,
  },
  {
    label: "Passed",
    value: total - liked,
    color: "text-rose-400",
    icon: <X size={13} className="text-rose-400" />,
  },
  {
    label: "Total",
    value: total,
    color: "text-purple-500",
    icon: <PawPrint size={13} className="text-purple-500" />,
  },
];

export default function Summary({ liked, total, onRestart }: Props) {
  const pct = Math.round((liked.length / total) * 100);
  const personality = useMemo(() => getPersonality(pct), [pct]);
  const canShare = typeof navigator !== "undefined" && "share" in navigator;

  async function handleShare() {
    try {
      await navigator.share({
        title: "Paws & Preferences",
        text: `I liked ${liked.length}/${total} cats and got "${personality.title}" — what's your cat personality?`,
        url: window.location.href,
      });
    } catch {
      // User dismissed the share sheet — no action needed
    }
  }

  return (
    <motion.div
      className="flex flex-col items-center w-full max-w-md px-4 pb-12 overflow-y-auto"
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, ease: "easeOut" }}
    >
      {/* Personality header */}
      <div className="text-center pt-10 pb-6">
        <motion.span
          className="text-6xl block mb-3"
          initial={{ scale: 0, rotate: -15 }}
          animate={{ scale: 1, rotate: 0 }}
          transition={{
            type: "spring",
            stiffness: 260,
            damping: 18,
            delay: 0.15,
          }}
        >
          {personality.emoji}
        </motion.span>
        <h1
          className="text-3xl font-black bg-gradient-to-r from-pink-500 to-purple-500
          bg-clip-text text-transparent"
        >
          {personality.title}
        </h1>
        <p className="text-sm text-gray-400 mt-1.5">{personality.sub}</p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-3 gap-3 w-full mb-6">
        {stats(liked.length, total).map(({ label, value, color, icon }) => (
          <motion.div
            key={label}
            className="bg-white rounded-2xl p-4 text-center shadow"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ type: "spring", stiffness: 300, damping: 22 }}
          >
            <div className={`text-4xl font-black leading-none ${color}`}>
              {value}
            </div>
            <div
              className="flex items-center justify-center gap-1
              text-xs text-gray-400 font-semibold mt-1.5"
            >
              {icon}
              {label}
            </div>
          </motion.div>
        ))}
      </div>

      {/* Liked grid */}
      <p className="w-full text-base font-extrabold text-gray-800 mb-3 px-1">
        {liked.length > 0
          ? `Cats you liked (${liked.length})`
          : "No liked cats yet"}
      </p>

      {liked.length > 0 ? (
        <motion.div
          className="grid grid-cols-3 gap-2.5 w-full"
          variants={containerVariants}
          initial="hidden"
          animate="show"
        >
          {liked.map((cat) => (
            <motion.div
              key={cat.id}
              variants={itemVariants}
              className="aspect-square rounded-2xl overflow-hidden bg-purple-100 shadow-sm"
            >
              {/* LikedImage handles its own loading, shimmer and retry */}
              <LikedImage cat={cat} />
            </motion.div>
          ))}
        </motion.div>
      ) : (
        <p className="text-gray-400 text-sm py-8 text-center">
          Maybe next time
        </p>
      )}

      {/* Action buttons */}
      <div className="flex flex-col items-center gap-3 mt-8 w-full">
        <motion.button
          onClick={onRestart}
          className="flex items-center gap-2 px-10 py-4 rounded-full font-extrabold
            text-white text-base bg-gradient-to-r from-pink-500 to-purple-500 shadow-lg
            focus:outline-none focus-visible:ring-4 focus-visible:ring-pink-300 w-full justify-center"
          whileHover={{ scale: 1.03 }}
          whileTap={{ scale: 0.96 }}
        >
          <RefreshCw size={18} />
          Meet more cats
        </motion.button>

        {canShare && (
          <motion.button
            onClick={handleShare}
            className="flex items-center gap-2 px-10 py-4 rounded-full font-extrabold
              text-purple-500 text-base bg-white shadow border border-purple-100
              focus:outline-none focus-visible:ring-4 focus-visible:ring-purple-200 w-full justify-center"
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.96 }}
          >
            <Share2 size={18} />
            Share your result
          </motion.button>
        )}
      </div>
    </motion.div>
  );
}
