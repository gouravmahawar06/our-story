import { useState } from "react";
import { motion } from "framer-motion";
import { CONFIG } from "../data/config";
import { playChime } from "./soundfx";

export default function Passcode({ onUnlock }) {
  const [code, setCode] = useState("");
  const [shake, setShake] = useState(false);

  const checkCode = (newCode) => {
    if (newCode.length === 6) {
      if (newCode === CONFIG.passcode) {
        navigator.vibrate?.(80);
        playChime();

        setTimeout(() => {
          onUnlock();
        }, 400);
      } else {
        navigator.vibrate?.([100, 50, 100]);

        setShake(true);

        setTimeout(() => {
          setShake(false);
          setCode("");
        }, 600);
      }
    }
  };

  const handleClick = (num) => {
    if (code.length >= 6) return;

    const newCode = code + num;
    setCode(newCode);

    checkCode(newCode);
  };

  const removeDigit = () => {
    setCode(code.slice(0, -1));
  };

  const numbers = [1, 2, 3, 4, 5, 6, 7, 8, 9, "", 0, "⌫"];

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{
        opacity: 1,
        scale: 1,
        x: shake ? [-10, 10, -10, 10, 0] : 0,
      }}
      transition={{ duration: 0.4 }}
      className="w-full max-w-sm"
    >
      <h2
        className="text-center text-3xl text-[#4A3A2E] mb-4"
        style={{ fontFamily: "Cormorant Garamond" }}
      >
        Enter Secret Code
      </h2>

      <p className="text-center text-[#8A7A6D] mb-10">
        Only {CONFIG.girlName} can unlock this place.
      </p>

      <div className="flex justify-center gap-4 mb-12">
        {[...Array(6)].map((_, i) => (
          <motion.div
            key={i}
            animate={{
              scale: i < code.length ? 1.2 : 1,
            }}
            className={`h-4 w-4 rounded-full border border-[#B79FBF]/40 ${
              i < code.length
                ? "bg-[#B67F8F] shadow-[0_0_18px_rgba(182,127,143,0.6)]"
                : "bg-transparent"
            }`}
          />
        ))}
      </div>

      <div className="grid grid-cols-3 gap-5">
        {numbers.map((item, index) => (
          <button
            key={index}
            onClick={() => {
              if (item === "⌫") {
                removeDigit();
              } else if (item !== "") {
                handleClick(item);
              }
            }}
            className="h-16 rounded-full bg-white/40 backdrop-blur-xl border border-[#c9ab8f]/30 text-[#4A3A2E] text-xl transition hover:bg-white/60 active:scale-90 shadow-sm"
          >
            {item}
          </button>
        ))}
      </div>
    </motion.div>
  );
}