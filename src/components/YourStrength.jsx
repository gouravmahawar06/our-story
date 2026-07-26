import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { CONFIG } from "../data/config";

const PARAGRAPHS = [
  "Ye clearly bolna chahta hoon, taaki koi doubt na rahe.",

  `Main sirf aapke easy parts se pyaar nahi karta, ${CONFIG.girlName}. Aapki strength se bhi karta hoon — aur pata hai wo strength hamesha soft nahi dikhti.`,

  "Aap ghar pe aise conversations mein baithi ho jo easy nahi thi, sirf is relationship ki wajah se jise duniya ne zaroorat se zyada mushkil bana diya. Fir bhi aap ruki. Ab bhi roz aati ho, un dino mein bhi jab na aana zyada easy hota.",

  "Aapka gussa mujhe koi flaw nahi lagta jise fix karna hai. Wo honesty hai. Aap mujhe exactly bata deti ho kaha khadi ho, bina pretend kiye. Isme apni hi ek courage lagti hai — zyada log toh bas quiet ho jaate hain.",

  "Mujhe pata hai main hamesha ye nahi bolta jab bolna chahiye — lekin mujhe dikhta hai aap kitna carry karti ho, aur main isse halke mein nahi leta. Aap 'too much' nahi ho. Aap hard to love nahi ho. Aap bas har cheez fully feel karti ho, aur mujhe lagta hai yehi aapki sabse beautiful baat hai.",
];

export default function YourStrength({ onContinue }) {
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
        your strength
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