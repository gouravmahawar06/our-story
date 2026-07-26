import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { CONFIG } from "../data/config";

// 👇 Yahan apni real conversation ki lines daal sakta hai (from: "him" ya "her")
const MESSAGES = [
  { from: "him", text: "Radhe Radhe 🙏" },
  { from: "her", text: "Radhe Radhe... Vese Aap Kon, Kya Mein Tumhe Janti Hu?" },
  { from: "him", text: "Mera Naam Gourav, Or Tum Mujhe nahi janti." },
  { from: "her", text: "Weird way to start a conversation." },
  { from: "him", text: "Best decision I ever made though." },
];

function TypingDots() {
  return (
    <div className="flex gap-1 px-4 py-3 rounded-2xl bg-white/70 w-fit">
      {[0, 1, 2].map((i) => (
        <motion.span
          key={i}
          animate={{ opacity: [0.3, 1, 0.3] }}
          transition={{ duration: 1, repeat: Infinity, delay: i * 0.2 }}
          className="h-1.5 w-1.5 rounded-full bg-[#8A7A6D]"
        />
      ))}
    </div>
  );
}

export default function HowWeMet({ onContinue }) {
  const [visibleCount, setVisibleCount] = useState(0);
  const [typing, setTyping] = useState(false);
  const [showOutro, setShowOutro] = useState(false);

  useEffect(() => {
    let i = 0;
    let cancelled = false;

    const step = () => {
      if (cancelled) return;
      if (i >= MESSAGES.length) {
        setTimeout(() => setShowOutro(true), 700);
        return;
      }
      setTyping(true);
      setTimeout(() => {
        if (cancelled) return;
        setTyping(false);
        setVisibleCount((c) => c + 1);
        i += 1;
        setTimeout(step, 550);
      }, 850);
    };

    const startTimer = setTimeout(step, 700);
    return () => {
      cancelled = true;
      clearTimeout(startTimer);
    };
  }, []);

  return (
    <div className="relative min-h-screen flex flex-col items-center justify-center px-6 py-10">

      <motion.div
        animate={{ opacity: [0.5, 0.8, 0.5] }}
        transition={{ duration: 4, repeat: Infinity }}
        className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 h-[380px] w-[380px] rounded-full bg-[#C9A8D9]/20 blur-[120px] -z-10"
      />

      <motion.p
        initial={{ opacity: 0, y: -6 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="text-[#B08C6A] uppercase tracking-[6px] text-xs mb-2"
      >
        where it all began
      </motion.p>

      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.3, duration: 0.8 }}
        style={{ fontFamily: "Cormorant Garamond" }}
        className="italic text-[#4A3A2E] text-lg mb-8"
      >
        Instagram, three years ago
      </motion.p>

      <div className="w-full max-w-sm rounded-[24px] bg-white/50 backdrop-blur-xl border border-[#D9C7A8]/50 p-5 shadow-lg min-h-[300px] flex flex-col justify-end gap-2.5">
        <AnimatePresence>
          {MESSAGES.slice(0, visibleCount).map((m, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 10, scale: 0.9 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.35 }}
              className={`flex ${m.from === "him" ? "justify-end" : "justify-start"}`}
            >
              <div
                className={`max-w-[75%] rounded-2xl px-4 py-2.5 text-sm leading-snug ${
                  m.from === "him"
                    ? "bg-gradient-to-br from-[#C98FA0] to-[#B79FBF] text-white rounded-br-sm"
                    : "bg-white/80 text-[#4A3A2E] rounded-bl-sm"
                }`}
              >
                {m.text}
              </div>
            </motion.div>
          ))}
        </AnimatePresence>

        {typing && (
          <div className="flex justify-start">
            <TypingDots />
          </div>
        )}
      </div>

      <AnimatePresence>
        {showOutro && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9 }}
            className="mt-8 w-full max-w-sm text-center"
          >
            <p
              style={{ fontFamily: "Cormorant Garamond" }}
              className="text-2xl text-[#4A3A2E] italic leading-relaxed mb-8"
            >
              Two strangers. One random hello.
              <br />
              <span className="text-[#B67F8F]">
                Three years, four meetings, and counting.
              </span>
            </p>

            <button
              onClick={onContinue}
              className="w-full rounded-full bg-gradient-to-r from-[#C98FA0] to-[#B79FBF] py-4 text-white transition-all duration-300 hover:scale-105 active:scale-95"
            >
              Continue →
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}