import { useEffect, useState } from "react";
import { motion } from "framer-motion";

const SHAYARIS = [
  {
    title: "❤️",
    lines: [
      "Distance never measured our love.",
      "It only measured how patiently",
      "two hearts could wait for one another.",
    ],
  },
  {
    title: "🌙",
    lines: [
      "I never counted the miles between us.",
      "I only counted the days",
      "until I could see your smile again.",
    ],
  },
  {
    title: "❤️",
    lines: [
      "Har intezaar ka ek haseen anjaam hota hai,",
      "Mujhe ye baat tumse milkar samajh aayi.",
    ],
  },
  {
    title: "💜",
    lines: [
      "Mohabbat shayad isi ko kehte hain…",
      "Jab kisi ek insaan ke hone se,",
      "Puri duniya khoobsurat lagne lage.",
    ],
  },
  {
    title: "🥹",
    lines: [
      "Log kehte hain waqt sab badal deta hai,",
      "Shayad isiliye har guzarta din,",
      "Mujhe tumse aur zyada mohabbat karna sikha deta hai.",
    ],
  },
  {
    title: "💌",
    lines: [
      "Kuch log zindagi mein aate hain,",
      "Aur kuch zindagi hi ban jaate hain…",
      "Tum doosri wali kahani ho.",
    ],
  },
];

function HandwrittenLine({ text, delay }) {
  const [visible, setVisible] = useState(0);
  const [started, setStarted] = useState(false);

  useEffect(() => {
    const startTimer = setTimeout(() => setStarted(true), delay);
    return () => clearTimeout(startTimer);
  }, [delay]);

  useEffect(() => {
    if (!started) return;
    let i = 0;
    const timer = setInterval(() => {
      i += 1;
      setVisible(i);
      if (i >= text.length) clearInterval(timer);
    }, 35);
    return () => clearInterval(timer);
  }, [started, text]);

  return (
    <p
      style={{ fontFamily: "Cormorant Garamond" }}
      className="text-2xl sm:text-3xl text-[#4A3A2E] italic leading-relaxed"
    >
      {text.slice(0, visible)}
      {started && visible < text.length && (
        <motion.span
          animate={{ opacity: [1, 0] }}
          transition={{ duration: 0.6, repeat: Infinity }}
          className="inline-block w-[2px] h-6 bg-[#B67F8F] ml-0.5 align-middle"
        />
      )}
    </p>
  );
}

function lineDuration(text) {
  return text.length * 35 + 500;
}

export default function Shayari({ onContinue }) {
  const [index, setIndex] = useState(0);
  const [key, setKey] = useState(0);
  const shayari = SHAYARIS[index];
  const isLast = index === SHAYARIS.length - 1;

  const totalDelay = shayari.lines.reduce(
    (acc, line) => acc + lineDuration(line),
    0
  );

  const next = () => {
    if (isLast) {
      onContinue?.();
      return;
    }
    setIndex((i) => i + 1);
    setKey((k) => k + 1);
  };

  let cumulativeDelay = 0;

  return (
    <div className="relative min-h-screen flex flex-col items-center justify-center px-6 py-10">

      <motion.div
        animate={{ opacity: [0.4, 0.7, 0.4] }}
        transition={{ duration: 4, repeat: Infinity }}
        className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 h-[380px] w-[380px] rounded-full bg-[#E8BF7A]/20 blur-[120px] -z-10"
      />

      <p className="text-[#B08C6A] uppercase tracking-[6px] text-xs mb-2">
        written for you
      </p>
      <p className="text-[#8A7A6D] text-xs mb-8">
        {index + 1} / {SHAYARIS.length}
      </p>

      <div
        key={key}
        className="w-full max-w-sm rounded-[24px] bg-[#FBF4E9] border border-[#D9C7A8]/60 p-8 sm:p-10 shadow-[0_20px_50px_rgba(90,60,50,0.2)] min-h-[260px] flex flex-col justify-center"
        style={{
          backgroundImage: "radial-gradient(#e8dcc8 0.6px, transparent 0.6px)",
          backgroundSize: "10px 10px",
        }}
      >
        <p className="text-center text-2xl mb-6">{shayari.title}</p>

        <div className="space-y-3">
          {shayari.lines.map((line, i) => {
            const delay = cumulativeDelay;
            cumulativeDelay += lineDuration(line);
            return <HandwrittenLine key={i} text={line} delay={delay} />;
          })}
        </div>
      </div>

      <motion.button
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: totalDelay / 1000 + 0.5 }}
        onClick={next}
        className="mt-10 w-full max-w-sm rounded-full bg-gradient-to-r from-[#C98FA0] to-[#B79FBF] py-4 text-white transition-all duration-300 hover:scale-105 active:scale-95"
      >
        {isLast ? "Continue →" : "Next shayari →"}
      </motion.button>
    </div>
  );
}