import { useState } from "react";
import { CONFIG } from "../data/config";
import { motion } from "framer-motion";
import Gallery from "./Gallery";
import Envelope from "./Envelope";
import GalleryEntrance from "./GalleryEntrance";

export default function Letter() {

  const [stage, setStage] = useState("letter");

  if (stage === "envelope") {
    return <Envelope />;
  }

  if (stage === "gallery") {
    return <Gallery onFinish={() => setStage("envelope")} />;
  }

  if (stage === "entrance") {
    return <GalleryEntrance onComplete={() => setStage("gallery")} />;
  }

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

          onClick={() => setStage("entrance")}

          className="
          mt-10
          w-full
          rounded-full
          bg-gradient-to-r
          from-[#C98FA0]
          to-[#B79FBF]
          py-4
          text-white
          text-lg
          transition-all
          duration-300
          hover:scale-105
          hover:shadow-[0_0_35px_rgba(183,159,191,0.45)]
          active:scale-95"

        >

          Continue →

        </button>

      </div>

    </motion.div>
  );
}