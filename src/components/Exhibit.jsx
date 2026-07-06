import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { CONFIG } from "../data/config";

const TITLES = [
  "The Beginning",
  "Worth Every Mile",
  "Where Distance Lost",
  "The Days I Wanted To Pause",
  "Still My Favourite Place",
];

export default function Exhibit() {
  const [current, setCurrent] = useState(0);
  const [flipped, setFlipped] = useState(false);

  const item = CONFIG.memories[current];

  return (
    <div className="min-h-screen flex items-center justify-center px-6">

      <AnimatePresence mode="wait">

        <motion.div

          key={current}

          initial={{opacity:0}}

          animate={{opacity:1}}

          exit={{opacity:0}}

          className="w-full max-w-md"

        >

          <motion.div

            animate={{
              rotateY: flipped ? 180 : 0
            }}

            transition={{
              duration:.8
            }}

            style={{
              transformStyle:"preserve-3d"
            }}

            className="relative h-[560px]"

          >

            {/* FRONT */}

            <div

              style={{
                backfaceVisibility:"hidden"
              }}

              className="absolute inset-0"

            >

              <img

                src={item.image}

                onClick={()=>setFlipped(true)}

                className="rounded-3xl w-full h-full object-cover cursor-pointer shadow-2xl"

              />

              <p className="text-center text-gray-500 mt-6 tracking-[5px] uppercase text-xs">

                Touch the photograph

              </p>

            </div>

            {/* BACK */}

            <div

              style={{
                transform:"rotateY(180deg)",
                backfaceVisibility:"hidden"
              }}

              className="absolute inset-0 rounded-3xl bg-[#111] border border-white/10 p-10 flex flex-col justify-center"

            >

              <h1

                style={{
                  fontFamily:"Cormorant Garamond"
                }}

                className="text-5xl text-white mb-8"

              >

                {TITLES[current]}

              </h1>

              <motion.p

                initial={{opacity:0,y:20}}

                animate={{opacity:1,y:0}}

                transition={{delay:.3}}

                className="text-gray-300 leading-9"

              >

                {item.message}

              </motion.p>

            </div>

          </motion.div>

        </motion.div>

      </AnimatePresence>

    </div>
  );
}