import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { CONFIG } from "../data/config";

const QUESTIONS = [
  {
    q: "Hum kaise mile the?",
    options: ["College mein", "Instagram pe", "Kisi party mein"],
    answer: 1,
  },
  {
    q: "Meri pehli message kya thi?",
    options: ["Hi", "Radhe Radhe", "Hello ji"],
    answer: 1,
  },
  {
    q: "Ab tak hum kitni baar mil chuke hain?",
    options: ["3 baar", "4 baar", "5 baar"],
    answer: 1,
  },
  {
    q: "Hamari relationship kab shuru hui?",
    options: ["27 July 2023", "12 August 2023", "1 January 2023"],
    answer: 0,
  },
];

export default function CoupleQuiz({ onContinue }) {
  const [index, setIndex] = useState(0);
  const [selected, setSelected] = useState(null);
  const [score, setScore] = useState(0);
  const [done, setDone] = useState(false);

  const question = QUESTIONS[index];

  const pick = (i) => {
    if (selected !== null) return;
    setSelected(i);
    if (i === question.answer) setScore((s) => s + 1);

    setTimeout(() => {
      if (index === QUESTIONS.length - 1) {
        setDone(true);
      } else {
        setIndex((idx) => idx + 1);
        setSelected(null);
      }
    }, 900);
  };

  return (
    <div className="relative min-h-screen flex flex-col items-center justify-center px-6 py-10">
      <p className="text-[#B08C6A] uppercase tracking-[6px] text-xs mb-2">
        how well do you know us?
      </p>
      <p className="text-[#8A7A6D] text-xs mb-10">
        {done ? "" : `${index + 1} / ${QUESTIONS.length}`}
      </p>

      <AnimatePresence mode="wait">
        {!done ? (
          <motion.div
            key={index}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            className="w-full max-w-sm"
          >
            <p
              style={{ fontFamily: "Cormorant Garamond" }}
              className="text-2xl italic text-[#4A3A2E] text-center mb-8"
            >
              {question.q}
            </p>

            <div className="space-y-3">
              {question.options.map((opt, i) => {
                const isCorrect = selected !== null && i === question.answer;
                const isWrong = selected === i && i !== question.answer;
                return (
                  <button
                    key={i}
                    onClick={() => pick(i)}
                    className={`w-full rounded-full py-3 px-5 text-sm text-left border transition ${
                      isCorrect
                        ? "bg-[#8FA377]/20 border-[#8FA377] text-[#4A3A2E]"
                        : isWrong
                        ? "bg-[#C98F8F]/20 border-[#C98F8F] text-[#4A3A2E]"
                        : "bg-white/40 border-[#D9C7A8]/60 text-[#4A3A2E]"
                    }`}
                  >
                    {opt}
                  </button>
                );
              })}
            </div>
          </motion.div>
        ) : (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="w-full max-w-sm text-center"
          >
            <p
              style={{ fontFamily: "Cormorant Garamond" }}
              className="text-3xl italic text-[#4A3A2E] mb-2"
            >
              {score} / {QUESTIONS.length}
            </p>
            <p className="text-[#B67F8F] text-sm mb-10">
              {score === QUESTIONS.length
                ? "Perfect. Told you, you know us better than anyone."
                : `Doesn't matter, ${CONFIG.girlName} — I'd still choose you every time.`}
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