import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { CONFIG } from "../data/config";

function SealRing() {
  return (
    <svg viewBox="0 0 100 100" width="70" height="70">
      <motion.circle
        cx="50" cy="50" r="34" fill="none" stroke="#B67F8F" strokeWidth="1.6"
        initial={{ pathLength: 0, opacity: 0 }} animate={{ pathLength: 1, opacity: 0.8 }}
        transition={{ duration: 1.4, ease: "easeInOut" }}
      />
      <motion.path
        d="M38 50 L46 58 L64 40" fill="none" stroke="#8A6FA8" strokeWidth="2.4"
        strokeLinecap="round" strokeLinejoin="round"
        initial={{ pathLength: 0, opacity: 0 }} animate={{ pathLength: 1, opacity: 1 }}
        transition={{ duration: 0.8, delay: 1.2, ease: "easeOut" }}
      />
    </svg>
  );
}

const PROMISES = [
  "Maine kabhi kisi ko aapke baare mein doubt karne ki wajah nahi di. Kabhi dunga bhi nahi.",
  "Meri aankhein, mera time, mera dil — sab pe aapka hi naam hai, jab se ye shuru hua hai. Wo change nahi hua, hoga bhi nahi.",
  "Isko lekar aapko kabhi sochne ki zaroorat nahi. Baaki jo bhi hum figure out kar rahe hain — ye wala part question mein nahi hai. Aap ho meri wo person.",
  "Mera koi bhi future aisa nahi jisme aap na ho. Na maine socha hai, na chahta hoon.",
  "Jab main old hone ke baare mein sochta hoon, aapka hi haath dikhta hai mujhe. Kisi aur ka nahi. Bas aapka. Hamesha aapka.",
  "Mujhe pata hai words bolna easy hota hai, prove karna mushkil. Isliye ye ek baar nahi bolunga — har roz prove karta rahunga, jitna time aap mujhe doge.",
];

export default function MyPromise({ onContinue }) {
  const [shown, setShown] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setShown(true), 500);
    return () => clearTimeout(t);
  }, []);

  return (
    <div className="relative min-h-screen flex flex-col items-center justify-center px-6 py-16 text-center">
      <p className="text-[#B08C6A] uppercase tracking-[6px] text-xs mb-10">
        mera vaada tujhse
      </p>

      <AnimatePresence>
        {shown && (
          <motion.div
            initial={{ opacity: 0, y: 15, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.9 }}
            className="w-full max-w-md rounded-[24px] bg-[#FBF4E9] border border-[#D9C7A8]/60 p-8 sm:p-10 shadow-[0_20px_50px_rgba(90,60,50,0.2)]"
          >
            <div className="flex justify-center mb-6">
              <SealRing />
            </div>

            <div className="space-y-5 text-left">
              {PROMISES.map((line, i) => (
                <motion.p
                  key={i}
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3 + i * 0.3, duration: 0.7 }}
                  style={{ fontFamily: "Cormorant Garamond" }}
                  className="text-xl italic text-[#4A3A2E] leading-relaxed"
                >
                  {line}
                </motion.p>
              ))}
            </div>

            <div className="mt-8 flex items-center gap-3">
              <div className="h-px flex-1 bg-[#D9C7A8]" />
              <div className="h-1.5 w-1.5 rounded-full bg-[#B67F8F]" />
              <div className="h-px flex-1 bg-[#D9C7A8]" />
            </div>

            <p className="mt-6 text-center text-[#5C4A3D] text-sm italic">
              — hamesha sirf tera, {CONFIG.girlName}. ❤️
            </p>
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {shown && (
          <motion.button
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 2.6, duration: 1 }}
            onClick={onContinue}
            className="petal-btn mt-10 w-full max-w-md rounded-full bg-gradient-to-r from-[#C98FA0] to-[#B79FBF] py-4 text-white hover:scale-105 active:scale-95"
          >
            Continue →
          </motion.button>
        )}
      </AnimatePresence>
    </div>
  );
}