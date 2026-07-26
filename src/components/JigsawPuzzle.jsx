import { useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { CONFIG } from "../data/config";
import { playChime } from "./soundfx";

const GRID = 3;

function shuffledOrder() {
  const arr = Array.from({ length: GRID * GRID }, (_, i) => i);
  do {
    for (let i = arr.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [arr[i], arr[j]] = [arr[j], arr[i]];
    }
  } while (arr.every((v, i) => v === i));
  return arr;
}

export default function JigsawPuzzle({ onContinue }) {
  const image = CONFIG.memories[0].image;
  const [order, setOrder] = useState(shuffledOrder);
  const [selected, setSelected] = useState(null);
  const [solved, setSolved] = useState(false);

  const tap = (pos) => {
    if (solved) return;
    if (selected === null) {
      setSelected(pos);
      return;
    }
    if (selected === pos) {
      setSelected(null);
      return;
    }
    const next = [...order];
    [next[selected], next[pos]] = [next[pos], next[selected]];
    setOrder(next);
    setSelected(null);

    if (next.every((v, i) => v === i)) {
      playChime();
      setTimeout(() => setSolved(true), 300);
    }
  };

  return (
    <div className="relative min-h-screen flex flex-col items-center justify-center px-6 py-10">
      <p className="text-[#B08C6A] uppercase tracking-[6px] text-xs mb-2">piece it back together</p>
      <p style={{ fontFamily: "Cormorant Garamond" }} className="italic text-[#4A3A2E] text-lg mb-8">
        tap two pieces to swap
      </p>

      <div className="relative w-72 h-72 rounded-2xl overflow-hidden shadow-[0_20px_50px_rgba(90,60,50,0.25)] border border-[#D9C7A8]/60 mb-4">
        <div className="grid grid-cols-3 grid-rows-3 w-full h-full">
          {order.map((piece, pos) => {
            const row = Math.floor(piece / GRID);
            const col = piece % GRID;
            return (
              <div
                key={pos}
                onClick={() => tap(pos)}
                className="relative overflow-hidden cursor-pointer"
                style={{
                  outline: selected === pos ? "3px solid #B67F8F" : "1px solid rgba(255,255,255,0.4)",
                }}
              >
                <div
                  className="absolute w-[300%] h-[300%]"
                  style={{
                    backgroundImage: `url(${image})`,
                    backgroundSize: "100% 100%",
                    top: `${-row * 100}%`,
                    left: `${-col * 100}%`,
                  }}
                />
              </div>
            );
          })}
        </div>

        <AnimatePresence>
          {solved && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="absolute inset-0 flex items-end justify-center pb-4 bg-gradient-to-t from-black/40 to-transparent"
            >
              <p className="text-white text-sm italic">complete ✨</p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <button
        onClick={onContinue}
        disabled={!solved}
        className="w-full max-w-sm rounded-full bg-gradient-to-r from-[#C98FA0] to-[#B79FBF] py-4 text-white transition-all duration-300 hover:scale-105 active:scale-95 disabled:opacity-40"
      >
        {solved ? "Continue →" : "Solve to continue"}
      </button>
    </div>
  );
}