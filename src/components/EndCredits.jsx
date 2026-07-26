import { motion } from "framer-motion";
import { CONFIG } from "../data/config";

const CREDITS = [
  { role: "Starring", name: `${CONFIG.girlName} & Me` },
  { role: "Directed by", name: "Love" },
  { role: "Written by", name: "Three Years of Us" },
  { role: "Music by", name: "Every Song That Reminded Me of You" },
  { role: "Produced by", name: "Long Distance & Patience" },
  { role: "Special Thanks", name: "Instagram, and one random Radhe Radhe" },
  { role: "Coming Soon", name: "Chapter Four" },
];

export default function EndCredits() {
  return (
    <div className="relative min-h-screen overflow-hidden bg-[#1c1330] flex items-center justify-center px-6">
      <motion.div
        initial={{ y: "60vh" }}
        animate={{ y: "-120vh" }}
        transition={{ duration: 18, ease: "linear" }}
        className="text-center space-y-10 w-full max-w-sm"
      >
        <p
          style={{ fontFamily: "Cormorant Garamond" }}
          className="text-3xl italic text-white mb-16"
        >
          This One's For You
        </p>

        {CREDITS.map((c) => (
          <div key={c.role}>
            <p className="text-[#C9A8D9] uppercase tracking-[4px] text-xs mb-1">
              {c.role}
            </p>
            <p
              style={{ fontFamily: "Cormorant Garamond" }}
              className="text-2xl italic text-white/90"
            >
              {c.name}
            </p>
          </div>
        ))}

        <p className="text-white/40 text-xs mt-16">— the end, for now ❤️</p>
      </motion.div>
    </div>
  );
}