import Letter from "./Letter";
import { useState, useRef, useCallback } from "react";
import Background from "./Background";
import Orb from "./Orb";
import Passcode from "./Passcode";
import FlowerReveal from "./FlowerReveal";
import GiftBox from "./GiftBox";
import HowWeMet from "./HowWeMet";
import DistanceMap from "./DistanceMap";
import Constellation from "./Constellation";
import Shayari from "./Shayari";
import SparkleTrail from "./SparkleTrail";
import ShakeSnowGlobe from "./ShakeSnowGlobe";
import ProgressBar from "./ProgressBar";
import ChapterMarker from "./ChapterMarker";
import SilkWipe from "./SilkWipe";
import GlowCursor from "./GlowCursor";
import MusicVisualizer from "./MusicVisualizer";
import ParticleNetwork from "./ParticleNetwork";
import ConfettiButton from "./ConfettiButton";
import { playWhoosh } from "./soundfx";
import { CONFIG } from "../data/config";
import { AnimatePresence, motion } from "framer-motion";
import { FaVolumeUp, FaVolumeMute } from "react-icons/fa";

const CHAPTERS = {
  giftbox: { number: "One", title: "A Gift" },
  howwemet: { number: "Two", title: "Where It Began" },
  distancemap: { number: "Three", title: "The Distance" },
  constellation: { number: "Four", title: "Trace The Sky" },
  shayari: { number: "Five", title: "Written For You" },
  main: { number: "Six", title: "This One's For You" },
};

function getGreeting() {
  const hour = new Date().getHours();
  if (hour >= 5 && hour < 12) return "Good morning";
  if (hour >= 12 && hour < 17) return "Good afternoon";
  if (hour >= 17 && hour < 21) return "Good evening";
  return "Still up? Same";
}

export default function LockScreen() {

  const [stage, setStage] = useState("giftbox");
  const [showPasscode, setShowPasscode] = useState(false);
  const [showFlowerReveal, setShowFlowerReveal] = useState(false);
  const [showLetter, setShowLetter] = useState(false);
  const [muted, setMuted] = useState(false);
  const [showSecret, setShowSecret] = useState(false);
  const [wiping, setWiping] = useState(false);
  const [musicPlaying, setMusicPlaying] = useState(false);

  const audioRef = useRef(null);
  const fadeInterval = useRef(null);
  const secretTaps = useRef(0);
  const secretTimer = useRef(null);
  const pendingStage = useRef(null);

  const goTo = (next) => {
    playWhoosh();
    pendingStage.current = next;
    setWiping(true);
  };

  const handleWipeMid = useCallback(() => {
    if (pendingStage.current) {
      setStage(pendingStage.current);
      pendingStage.current = null;
    }
  }, []);

  const handleWipeDone = useCallback(() => {
    setWiping(false);
  }, []);

  const handleSecretTap = () => {
    secretTaps.current += 1;
    clearTimeout(secretTimer.current);

    if (secretTaps.current >= 5) {
      setShowSecret(true);
      secretTaps.current = 0;
    } else {
      secretTimer.current = setTimeout(() => {
        secretTaps.current = 0;
      }, 2500);
    }
  };

  const startMusic = () => {
    const audio = audioRef.current;
    if (!audio) return;

    audio.volume = 0;
    audio.play().catch(() => {});
    setMusicPlaying(true);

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
  const progressStage = showLetter ? "journey" : stage;

  let content;

  if (stage === "giftbox") {
    content = <GiftBox onOpen={() => goTo("howwemet")} />;
  } else if (stage === "howwemet") {
    content = <HowWeMet onContinue={() => goTo("distancemap")} />;
  } else if (stage === "distancemap") {
    content = <DistanceMap onContinue={() => goTo("constellation")} />;
  } else if (stage === "constellation") {
    content = <Constellation onContinue={() => goTo("shayari")} />;
  } else if (stage === "shayari") {
    content = <Shayari onContinue={() => goTo("main")} />;
  } else if (showLetter) {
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
              <p className="text-center text-[#B08C6A] uppercase tracking-[4px] text-xs mb-4">
                {getGreeting()}, {CONFIG.girlName}
              </p>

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

              <p
                onClick={handleSecretTap}
                className="mt-6 text-center text-[#8A7A6D] select-none"
              >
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

  const chapter = CHAPTERS[stage];

  return (
    <>
      <Background />
      <ParticleNetwork />

      <audio ref={audioRef} src={CONFIG.song} loop />

      <GlowCursor />
      <SparkleTrail />
      <ShakeSnowGlobe />
      <ProgressBar stage={progressStage} />
      <SilkWipe active={wiping} onMid={handleWipeMid} onDone={handleWipeDone} />
      <ConfettiButton />

      {chapter && <ChapterMarker key={stage} number={chapter.number} title={chapter.title} />}

      {showMusicControl && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1 }}
          className="fixed top-6 right-6 z-50 flex items-center gap-2 rounded-full bg-white/50 backdrop-blur-xl border border-[#c9ab8f]/30 px-3 py-2 shadow-sm"
        >
          <MusicVisualizer active={musicPlaying && !muted} />
          <button
            onClick={toggleMute}
            className="flex h-6 w-6 items-center justify-center text-[#6b5544]/70 hover:text-[#6b5544] transition"
          >
            {muted ? <FaVolumeMute size={14} /> : <FaVolumeUp size={14} />}
          </button>
        </motion.div>
      )}

      {content}

      <AnimatePresence>
        {showSecret && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[60] flex items-center justify-center bg-black/30 backdrop-blur-sm px-6"
            onClick={() => setShowSecret(false)}
          >
            <motion.div
              initial={{ opacity: 0, y: 20, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              onClick={(e) => e.stopPropagation()}
              className="max-w-sm w-full rounded-[24px] bg-[#FBF4E9] border border-[#D9C7A8]/60 p-8 text-center shadow-2xl"
            >
              <p className="text-[#B08C6A] uppercase tracking-[4px] text-xs mb-4">
                you found me
              </p>
              <p
                style={{ fontFamily: "Cormorant Garamond" }}
                className="text-2xl text-[#4A3A2E] leading-relaxed mb-6"
              >
                I didn't hide much else, but I wanted at least
                one little secret just for us.
                <br />
                <span className="text-[#B67F8F] italic">
                  That's very you, {CONFIG.girlName} — always curious.
                </span>
              </p>
              <button
                onClick={() => setShowSecret(false)}
                className="w-full rounded-full bg-[#4A3A2E] py-3 text-[#FBF4E9] text-sm tracking-wide"
              >
                Close
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}