import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { CONFIG } from "../data/config";

const PARAGRAPHS = [
  "Ek cheez hai jo maine is website mein kahi aur nahi dikhai.",

  "Isliye nahi ki wo sach nahi thi. Isliye kyuki likhna asaan nahi tha.",

  "Ye teesra saal humara sabse mushkil raha. Wo raatein jab tumne bola 'chhod do mujhe', 'mujhe nahi rehna tumhare saath' — aur har baar, mera dil ye maanne ko tayaar hi nahi hua, kyuki tumhare bina zindagi meine kabhi socha hi nahi tha.",

  "Mujhe pata hai main perfect nahi hoon, Pari. Har baar sahi baat sahi time pe nahi bol paata. Lekin ek baat pata honi chahiye — jab aap roti ho, mera dil bhi utna hi rota hai, chahe main dikha na paau, chahe aap bole ki mujhe farak nahi padta. Padta hai. Jitna aap sochti ho usse kahi zyada.",

  "Bhulakkad bhi hoon main kabhi kabhi — dates, promises, choti choti baatein jo aapke liye matter karti hain. Aur jab aisa hota hai, tumhe lagta hai jaise main badal gaya hoon, ki pehle jitna pyaar nahi karta. Ye kabhi sach nahi tha. Bhoolna kabhi kam pyaar karne ki wajah se nahi hua — bas main insaan hoon, aur seekh raha hoon un cheezo ko sambhalna jo aapke liye sabse zyada matter karti hain.",

  "Tum ruki, jab tumhari apni family ne tumhe mere karan kafi kuch sunaya. Fir bhi tum roz mujhse baat karti rahi, bina ruke. Ye mujhe dikhta hai. Hamesha dikha hai. Main isse halke mein nahi leta.",

  "Ek aur baat honestly bolni hai, kyuki tum iski hakdaar hai. Mujhe pata hai kabhi kabhi lagta hoga ki tumhare kareeb aana hi mera sabse bada wish hai. Bata dena chahta hoon — ye kabhi meri poori love ka matlab nahi tha, sirf ek zariya tha, aur agar tumhe bas mere patience ki zaroorat hoti, main poori zindagi de deta bina kisi shikayat ke, bina kisi pressure ke, kabhi tumhe kisi ek cheez tak seemit mehsoos karaye bina. Kyuki tumse pyaar karna kabhi kisi shart pe nahi tha.",

  "Main ye nahi keh raha ki kabhi gussa mat karna — wo aapka hissa hai, aur main aapse pyaar karta hoon, aapka poora wajood, un hisso ke saath bhi jo kabhi kabhi mushkil hote hain. Bas itna chahta hoon ki jab ladai ho, hum saath mein ladein. Bata do mujhe kya galat kiya. Vaada karta hoon sununga. Vaada karta hoon koshish karta rahunga, har din, jitna waqt tum mujhe dogi.",

  "Jo bhi maine mushkil banaya jo mushkil hona hi nahi chahiye tha — sorry.",

  "Har baar jo tum fir bhi ruki — thank you.",

  "Kabhi kabhi aankh band karke sochta hoon — ek chhota sa ghar, koi countdown nahi, station pe koi alvida nahi. Bas simple subah. Main chai galat banaunga, tum mujhe sudharogi, dono has denge. Koi screen beech mein nahi, koi time zone nahi, koi distance measure karne ko nahi. Bas tum, mera haath pakadti hui bina puche, kyuki wo bas hamesha wahi hota hai.",

  "Mujhe humari aisi kahani nahi chahiye jo khatam ho jaye. Mujhe wo loud, messy, imperfect wali kahani chahiye jisme hum budhape mein bhi ek doosre ko hi chunte rahein, har baar.",

  "Toh ye mera vaada hai — mein kabhi aapka haath nahi chodunga. Ladai mein nahi, mushkil mein nahi, kabhi nahi. Bas itna chahta hoon ki tum bhi mera haath waise hi pakde rakhna, har cheez mein. Chalo milke apni sabse achhi duniya banate hain, ek ek eent karke, har ladai ke baad, har baar ek doosre tak wapas aake.",

  "Main tujhse pyaar karta hoon, Pari. Sirf aasan hisse nahi. Tera poora wajood. Hamesha.",
];

function RingsSeal() {
  return (
    <svg viewBox="0 0 140 80" width="120" height="70">
      <motion.circle
        cx="55" cy="40" r="26" fill="none" stroke="#B67F8F" strokeWidth="2.2"
        initial={{ pathLength: 0, opacity: 0 }} animate={{ pathLength: 1, opacity: 0.9 }}
        transition={{ duration: 1.2, ease: "easeInOut" }}
      />
      <motion.circle
        cx="85" cy="40" r="26" fill="none" stroke="#8A6FA8" strokeWidth="2.2"
        initial={{ pathLength: 0, opacity: 0 }} animate={{ pathLength: 1, opacity: 0.9 }}
        transition={{ duration: 1.2, delay: 0.35, ease: "easeInOut" }}
      />
      <motion.circle
        cx="55" cy="16" r="2" fill="#E8BF7A"
        initial={{ scale: 0, opacity: 0 }} animate={{ scale: 1, opacity: 1 }}
        transition={{ delay: 1.3, duration: 0.5 }}
      />
      <motion.circle
        cx="85" cy="16" r="2" fill="#E8BF7A"
        initial={{ scale: 0, opacity: 0 }} animate={{ scale: 1, opacity: 1 }}
        transition={{ delay: 1.5, duration: 0.5 }}
      />
    </svg>
  );
}

export default function OurHardestYear({ onContinue }) {
  const [visible, setVisible] = useState(0);

  useEffect(() => {
    if (visible >= PARAGRAPHS.length) return;
    const delay = visible === 0 ? 800 : 2600;
    const t = setTimeout(() => setVisible((v) => v + 1), delay);
    return () => clearTimeout(t);
  }, [visible]);

  const done = visible >= PARAGRAPHS.length;

  return (
    <div className="relative min-h-screen flex flex-col items-center justify-center px-6 py-16">
      <p className="text-[#B08C6A] uppercase tracking-[6px] text-xs mb-10">
        wo hissa jo main aksar nahi bolta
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
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4, duration: 1 }}
            className="flex flex-col items-center mt-10"
          >
            <RingsSeal />
            <motion.button
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.8, duration: 1 }}
              onClick={onContinue}
              className="petal-btn mt-8 w-full max-w-md rounded-full bg-gradient-to-r from-[#C98FA0] to-[#B79FBF] py-4 text-white hover:scale-105 active:scale-95"
            >
              Continue →
            </motion.button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}