import { useState } from "react";
import { CONFIG } from "../data/config";
import { motion, AnimatePresence } from "framer-motion";
import Gallery from "./Gallery";
import Envelope from "./Envelope";
import GalleryEntrance from "./GalleryEntrance";
import ThreeYears from "./ThreeYears";
import NextMeeting from "./NextMeeting";
import VinylMoment from "./VinylMoment";
import JigsawPuzzle from "./JigsawPuzzle";
import Postcards from "./Postcards";
import InfiniteSlider from "./InfiniteSlider";
import CoinFlip from "./CoinFlip";
import TimeCapsule from "./TimeCapsule";
import CoupleQuiz from "./CoupleQuiz";
import InvisibleInk from "./InvisibleInk";
import LoveMeter from "./LoveMeter";
import CozyRainWindow from "./CozyRainWindow";
import CertificateOfLove from "./CertificateOfLove";
import EndCredits from "./EndCredits";
import ChapterMenu from "./ChapterMenu";
import OurHardestYear from "./OurHardestYear";
import MyPromise from "./MyPromise";
import BeingHonestWithMyself from "./BeingHonestWithMyself";
import GrowingTogether from "./GrowingTogether";
import WhatYouveTaughtMe from "./WhatYouveTaughtMe";
import YourStrength from "./YourStrength";
import NoteToFutureMe from "./NoteToFutureMe";

const CHAPTER_LIST = [
  { key: "letter", label: "The Letter" },
  { key: "milestone", label: "Three Years" },
  { key: "nextmeeting", label: "Next Meeting" },
  { key: "vinyl", label: "Our Song" },
  { key: "puzzle", label: "Puzzle" },
  { key: "postcards", label: "Postcards" },
  { key: "slider", label: "Infinite Love" },
  { key: "coin", label: "Coin Flip" },
  { key: "capsule", label: "Time Capsule" },
  { key: "quiz", label: "Couple Quiz" },
  { key: "ink", label: "Secret Note" },
  { key: "lovemeter", label: "Love Meter" },
  { key: "hardyear", label: "The Hard Year" },
  { key: "promise", label: "My Promise" },
  { key: "honest", label: "Being Honest" },
  { key: "growing", label: "Growing Together" },
  { key: "taught", label: "What You've Taught Me" },
  { key: "strength", label: "Your Strength" },
  { key: "notetoself", label: "Note to Future Me" },
  { key: "rain", label: "Rainy Window" },
  { key: "certificate", label: "Certificate" },
  { key: "entrance", label: "Gallery Entrance" },
  { key: "gallery", label: "The Gallery" },
  { key: "envelope", label: "The Envelope" },
  { key: "credits", label: "End Credits" },
];

export default function Letter() {

  const [stage, setStage] = useState("letter");

  const renderStage = () => {
    if (stage === "credits") return <EndCredits />;
    if (stage === "envelope") return <Envelope onFinish={() => setStage("credits")} />;
    if (stage === "gallery") return <Gallery onFinish={() => setStage("envelope")} />;
    if (stage === "entrance") return <GalleryEntrance onComplete={() => setStage("gallery")} />;
    if (stage === "certificate") return <CertificateOfLove onContinue={() => setStage("entrance")} />;
    if (stage === "rain") return <CozyRainWindow onContinue={() => setStage("certificate")} />;
    if (stage === "notetoself") return <NoteToFutureMe onContinue={() => setStage("rain")} />;
    if (stage === "strength") return <YourStrength onContinue={() => setStage("notetoself")} />;
    if (stage === "taught") return <WhatYouveTaughtMe onContinue={() => setStage("strength")} />;
    if (stage === "growing") return <GrowingTogether onContinue={() => setStage("taught")} />;
    if (stage === "honest") return <BeingHonestWithMyself onContinue={() => setStage("growing")} />;
    if (stage === "promise") return <MyPromise onContinue={() => setStage("honest")} />;
    if (stage === "hardyear") return <OurHardestYear onContinue={() => setStage("promise")} />;
    if (stage === "lovemeter") return <LoveMeter onContinue={() => setStage("hardyear")} />;
    if (stage === "ink") return <InvisibleInk onContinue={() => setStage("lovemeter")} />;
    if (stage === "quiz") return <CoupleQuiz onContinue={() => setStage("ink")} />;
    if (stage === "capsule") return <TimeCapsule onContinue={() => setStage("quiz")} />;
    if (stage === "coin") return <CoinFlip onContinue={() => setStage("capsule")} />;
    if (stage === "slider") return <InfiniteSlider onContinue={() => setStage("coin")} />;
    if (stage === "postcards") return <Postcards onContinue={() => setStage("slider")} />;
    if (stage === "puzzle") return <JigsawPuzzle onContinue={() => setStage("postcards")} />;
    if (stage === "vinyl") return <VinylMoment onContinue={() => setStage("puzzle")} />;
    if (stage === "nextmeeting") return <NextMeeting onContinue={() => setStage("vinyl")} />;
    if (stage === "milestone") return <ThreeYears onContinue={() => setStage("nextmeeting")} />;

    return (
      <motion.div
        initial={{ opacity: 0, y: 60 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
        className="flex min-h-screen items-center justify-center px-6"
      >
        <div
          className="w-full max-w-md rounded-[32px]
          border border-[#c9ab8f]/30
          bg-white/50
          backdrop-blur-2xl
          p-8 shadow-xl"
        >

          <h2
            className="text-5xl text-center text-[#4A3A2E] mb-8 font-light"
            style={{ fontFamily: "Cormorant Garamond" }}
          >
            To my favourite person,
          </h2>

          <p className="text-[#5C4A3D] leading-9 text-lg">

            Dear{" "}
            <span className="text-[#B67F8F] font-semibold">
              {CONFIG.nickname}
            </span>,

            <br /><br />

            Agar tum yaha tak pahunch gayi ho...

            <br />

            to shayad meri coding ne woh keh diya
            jo main words me kabhi properly nahi keh paaya.

            <br /><br />

            Shayad ye sirf ek website hai...

            <br />

            Lekin mere liye ye meri feelings ka
            ek chhota sa universe hai.

            <br /><br />

            Thank you for making my ordinary
            life feel extraordinary.

            <br />

            Aur thank you...

            <br />

            meri favourite memory banne ke liye. ❤️

          </p>

          <button

            onClick={() => setStage("milestone")}

            className="
            petal-btn
            mt-10
            w-full
            rounded-full
            bg-gradient-to-r
            from-[#C98FA0]
            to-[#B79FBF]
            py-4
            text-white
            text-lg
            hover:scale-105
            hover:shadow-[0_0_35px_rgba(183,159,191,0.45)]
            active:scale-95"

          >

            Continue →

          </button>

        </div>

      </motion.div>
    );
  };

  return (
    <>
      <ChapterMenu chapters={CHAPTER_LIST} current={stage} onSelect={setStage} />

      <AnimatePresence mode="wait">
        <motion.div
          key={stage}
          initial={{ opacity: 0, filter: "blur(6px)" }}
          animate={{ opacity: 1, filter: "blur(0px)" }}
          exit={{ opacity: 0, filter: "blur(6px)" }}
          transition={{ duration: 0.4 }}
        >
          {renderStage()}
        </motion.div>
      </AnimatePresence>
    </>
  );
}