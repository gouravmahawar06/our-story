import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const PARAGRAPHS = [
  "Ek chhoti si note, khud ke liye — jab kabhi ye sab bhool jaun.",

  "Agar main isse kabhi dobara padh raha hoon, kisi fight ke beech, kisi overthinking ke beech, wahi purana fear wapas aata hua feel ho raha ho — ruk ja. Breathe le. Yaad kar kyu banaya tha ye sab.",

  "Wo isliye nahi ruki kyuki tu perfect hai. Wo isliye ruki kyuki tu try karta rehta hai. Toh try karta reh. Defend karne se zyada sun. Fear karne se zyada trust kar. Itna dheere pakad ki wo breathe kar sake, aur itna tight ki use kabhi doubt na ho ki tu wahi hai.",

  "Ye koi ek baar ka promise nahi tha. Ye roz dobara karna padta hai.",

  "Toh — future wale mujhe, ye teri reminder hai. Better kar. Zor se pyaar kar. Ruk ja.",
];

export default function NoteToFutureMe({ onContinue }) {
  const [visible, setVisible] = useState(0);

  useEffect(() => {
    if (visible >= PARAGRAPHS.length) return;
    const delay = visible === 0 ? 700 : 2400;
    const t = setTimeout(() => setVisible((v) => v + 1), delay);
    return () => clearTimeout(t);
  }, [visible]);

  const done = visible >= PARAGRAPHS.length;

  return (
    <div className="relative min-h-screen flex flex-col items-center justify-center px-6 py-16">
      <p className="text-[#B08C6A] uppercase tracking-[6px] text-xs mb-10">
        a note to future me
      </p>

      <div className="w-full max-w-md space-y-6">
        <AnimatePresence>
          {PARAGRAPHS.slice(0, visible).map((text, i) => (
            <motion.p
              key={i}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1 }}
              style={{ fontFamily: "Cormorant Garamond" }}
              className="text-xl sm:text-2xl italic leading-relaxed text-[#4A3A2E]"
            >
              {text}
            </motion.p>
          ))}
        </AnimatePresence>
      </div>

      <AnimatePresence>
        {done && (
          <motion.button
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8, duration: 1 }}
            onClick={onContinue}
            className="petal-btn mt-12 w-full max-w-md rounded-full bg-gradient-to-r from-[#C98FA0] to-[#B79FBF] py-4 text-white hover:scale-105 active:scale-95"
          >
            Continue →
          </motion.button>
        )}
      </AnimatePresence>
    </div>
  );
}