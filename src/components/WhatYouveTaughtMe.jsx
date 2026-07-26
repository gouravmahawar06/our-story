import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { CONFIG } from "../data/config";

const PARAGRAPHS = [
  "Isse close karne se pehle, ek baat batani hai jo shayad aapne kabhi mujhse suni na ho.",

  "Teen saalo mein aapne mujhe khud ke baare mein utna sikhaya hai jitna apke bare mein shayad hi kisi or ko pata ho.",

  "Aapne sikhaya ki love sirf easy, warm parts mein nahi hoti — hard days mein bhi saath khade rehna hota hai, un dino mein bhi jab hum dono apne best mein nahi hote. Aapne wo patience sikhaya jo mujhe khud pata nahi tha ki mere andar hai. Aapne sikhaya ki kisi ko miss karna kya hota hai, sirf word bolna nahi.",

  "Aapne mujhe thoda soft banaya, thoda zyada honest apne feelings ko lekar, unhe dabane ki jagah. Aur ab, bina chahe bhi, aap mujhe wo jagah dikha rahi ho jaha mujhe abhi bhi grow karna hai. Wo bhi ek gift hai, chahe us moment mein aisa na lage.",

  `Main teen saalo mein khud ka ek better version bana, ${CONFIG.girlName}. Aur uska kaafi hissa — quietly, bina aapke try kiye hi — aapki wajah se hai.`,
];

export default function WhatYouveTaughtMe({ onContinue }) {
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
        what you've taught me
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