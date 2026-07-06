import Letter from "./Letter";
import { useState, useRef } from "react";
import Background from "./Background";
import Orb from "./Orb";
import Passcode from "./Passcode";
import FlowerReveal from "./FlowerReveal";
import { CONFIG } from "../data/config";
import { AnimatePresence, motion } from "framer-motion";
import { FaVolumeUp, FaVolumeMute } from "react-icons/fa";

export default function LockScreen() {

  const [showPasscode, setShowPasscode] = useState(false);
  const [showFlowerReveal, setShowFlowerReveal] = useState(false);
  const [showLetter, setShowLetter] = useState(false);
  const [muted, setMuted] = useState(false);

  const audioRef = useRef(null);
  const fadeInterval = useRef(null);

  const startMusic = () => {
    const audio = audioRef.current;
    if (!audio) return;

    audio.volume = 0;
    audio.play().catch(() => {});

    let v = 0;
    clearInterval(fadeInterval.current);
    fadeInterval.current = setInterval(() => {
      v += 0.05;
      if (v >= 0.55) {
        v = 0.55;
        clearInterval(fadeInterval.current);
      }
      audio.volume = v;
    }, 150);
  };

  const toggleMute = () => {
    const audio = audioRef.current;
    if (!audio) return;
    audio.muted = !audio.muted;
    setMuted(audio.muted);
  };

  const showMusicControl = showFlowerReveal || showLetter;

  let content;

  if (showLetter) {
    content = <Letter />;
  } else if (showFlowerReveal) {
    content = <FlowerReveal onComplete={() => setShowLetter(true)} />;
  } else {
    content = (
      <div className="relative flex min-h-screen items-center justify-center px-6">
        <AnimatePresence mode="wait">
          {!showPasscode ? (
            <motion.div
              key="intro"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{
                opacity: 0,
                scale: 0.9,
                filter: "blur(10px)",
              }}
              className="w-full max-w-md"
            >
              <h1
                className="text-center text-5xl text-[#4A3A2E] font-light leading-tight"
                style={{ fontFamily: "Cormorant Garamond" }}
              >
                Every story
                <br />
                begins somewhere.
                <br />
                <span className="text-[#B67F8F] italic">
                  This one begins with you.
                </span>
              </h1>

              <p className="mt-6 text-center text-[#8A7A6D]">
                Touch the orb to begin
              </p>

              <div className="mt-16 flex justify-center">
                <Orb onClick={() => setShowPasscode(true)} />
              </div>
            </motion.div>
          ) : (
            <Passcode
              onUnlock={() => {
                startMusic();
                setTimeout(() => {
                  setShowFlowerReveal(true);
                }, 400);
              }}
            />
          )}
        </AnimatePresence>
      </div>
    );
  }

  return (
    <>
      <Background />

      <audio ref={audioRef} src={CONFIG.song} loop />

      {showMusicControl && (
        <motion.button
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1 }}
          onClick={toggleMute}
          className="fixed top-6 right-6 z-50 flex h-11 w-11 items-center justify-center rounded-full bg-white/50 backdrop-blur-xl border border-[#c9ab8f]/30 text-[#6b5544]/70 hover:text-[#6b5544] transition shadow-sm"
        >
          {muted ? <FaVolumeMute size={16} /> : <FaVolumeUp size={16} />}
        </motion.button>
      )}

      {content}
    </>
  );
}