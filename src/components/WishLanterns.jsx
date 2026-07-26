import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const WISHES = [
  "May every reunion feel like the first one.",
  "May distance keep shrinking, year after year.",
  "May we grow old still choosing each other.",
];

function Lantern({ index, wish, onTap, released }) {
  return (
    <motion.div
      initial={{ y: 0, opacity: 1 }}
      animate={
        released
          ? { y: -700, opacity: 0, x: [0, 15, -10, 0] }
          : { y: [0, -14, 0] }
      }
      transition={
        released
          ? { duration: 2.2, ease: "easeIn" }
          : { duration: 3 + index * 0.4, repeat: Infinity, ease: "easeInOut" }
      }
      onClick={() => !released && onTap(index)}
      className="relative cursor-pointer"
      style={{ left: `${index * 26 - 26}px` }}
    >
      <div className="relative w-11 h-14">
        <div className="absolute inset-0 rounded-t-full rounded-b-md bg-gradient-to-b from-[#F2C46A] to-[#E89A5C] shadow-[0_0_25px_rgba(242,196,106,0.6)]" />
        <div className="absolute -top-2 left-1/2 -translate-x-1/2 w-6 h-1 rounded-full bg-[#8A6B4A]" />
      </div>
    </motion.div>
  );
}

export default function WishLanterns() {
  const [tapped, setTapped] = useState(null);
  const [released, setReleased] = useState([]);

  const handleTap = (i) => {
    setTapped(i);
  };

  const closeAndRelease = () => {
    setReleased((r) => [...r, tapped]);
    setTapped(null);
  };

  return (
    <div className="relative flex justify-center gap-6 h-24 mb-2">
      {WISHES.map((wish, i) => (
        <Lantern
          key={i}
          index={i}
          wish={wish}
          onTap={handleTap}
          released={released.includes(i)}
        />
      ))}

      <AnimatePresence>
        {tapped !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[70] flex items-center justify-center bg-black/30 backdrop-blur-sm px-6"
            onClick={closeAndRelease}
          >
            <motion.div
              initial={{ opacity: 0, y: 20, scale: 0.9 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              onClick={(e) => e.stopPropagation()}
              className="max-w-xs w-full rounded-[20px] bg-[#FBF4E9] border border-[#D9C7A8]/60 p-7 text-center shadow-2xl"
            >
              <p
                style={{ fontFamily: "Cormorant Garamond" }}
                className="text-xl italic text-[#4A3A2E] leading-relaxed mb-5"
              >
                "{WISHES[tapped]}"
              </p>
              <button
                onClick={closeAndRelease}
                className="w-full rounded-full bg-[#4A3A2E] py-2.5 text-[#FBF4E9] text-xs tracking-wide"
              >
                release the lantern
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}