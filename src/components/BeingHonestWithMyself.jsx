import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { CONFIG } from "../data/config";

const PARAGRAPHS = [
  "Ek aur honest baat, likhna band karne se pehle.",

  "Main overthink karta hoon. Bahut. Choti si baatein mere mind mein badi ban jaati hain, pata bhi nahi chalta kab. Aur kabhi kabhi ye overthinking possessiveness ban jaati hai — bahut tight hold karna, fear ki wajah se, love ki wajah se nahi.",

  "Ye mujhe fix karna hai. Par aapko bhi samjhna chahiye ki merko bhot overthinking ho jati hai bhot pareshan ho jata hu.",

  "Aap mujhe har baar reassurance dene ke liye owe nahi karti. Apne din ki har detail batane ke liye owe nahi karti taaki prove ho ki kuch hide nahi kar rahi. Or aesa hi hona chahiye jese ham dono abtak itna kuch share karte aaye hein apni life ki problems dono ek doosre ko batate aaye hein or saath mein sari problems fix karte aaye hein.",

  "Maine aapko photos post karne se, stories lagane se ksbhi nahi roka haan I am sorry phele ki baton ke liye itna toxic hona bhi galat tha sorry uss sab ke liye , jitni baar mujhe khud pe proud hona chahiye tha utni baar nahi hua. Ye aapke saath fair nahi tha. Toh — jo mann kare post karo, jab mann kare tab post karo. Haan lekin aap merse song to pooch hi sakti ho har baar ki trha mein kabhi mana nahi karunga betu. Main wo reason nahi banunga jispe aap kuch share karne se pehle hesitate karo.",

  "Kahi jaane mein bhi waisa hi hai. Apne friends se milne ke liye, apni life apne hisaab se jeene ke liye aapko meri permission nahi chahiye. Haan bas isme bhi aesa hi ki atleast merko batake jaao ya aake batado to merko accha lagega betu. Main aap pe trust karta hoon. Har roz choose karta hoon, un dino mein bhi jab mera mind mujhe kuch aur sochne pe majboor karta hai.",

  "Ye sab isliye bata raha hoon kyuki main chahta hoon ki jo version mera aapko pyaar karta hai, wo aapko free feel karaye, watched nahi. Main iske upar kaam kar raha hoon. Karta rahunga — isliye nahi kyuki aapne bola, balki isliye kyuki aap deserve karti ho kisi aise insaan ko jo itna tight pakde bina pyaar kar sake.",
];

export default function BeingHonestWithMyself({ onContinue }) {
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
        being honest with myself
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