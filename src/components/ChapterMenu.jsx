import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function ChapterMenu({ chapters, current, onSelect }) {
  const [open, setOpen] = useState(false);

  return (
    <>
      <motion.button
        onClick={() => setOpen(true)}
        whileTap={{ scale: 0.9 }}
        className="fixed top-6 left-6 z-[120] flex h-11 w-11 items-center justify-center rounded-full bg-white/50 backdrop-blur-xl border border-[#c9ab8f]/30 shadow-sm text-[#4A3A2E]"
      >
        <svg width="16" height="12" viewBox="0 0 16 12" fill="none">
          <line x1="0" y1="1" x2="16" y2="1" stroke="currentColor" strokeWidth="1.4" />
          <line x1="0" y1="6" x2="16" y2="6" stroke="currentColor" strokeWidth="1.4" />
          <line x1="0" y1="11" x2="16" y2="11" stroke="currentColor" strokeWidth="1.4" />
        </svg>
      </motion.button>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[130] bg-black/30 backdrop-blur-sm flex items-center justify-center px-6"
            onClick={() => setOpen(false)}
          >
            <motion.div
              initial={{ opacity: 0, y: 20, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-xs rounded-[24px] bg-[#FBF4E9] border border-[#D9C7A8]/60 p-6 shadow-2xl max-h-[70vh] overflow-y-auto no-scrollbar"
            >
              <p className="text-center text-[#B08C6A] uppercase tracking-[4px] text-xs mb-5">
                jump to a chapter
              </p>

              <div className="space-y-1.5">
                {chapters.map((c) => (
                  <button
                    key={c.key}
                    onClick={() => {
                      onSelect(c.key);
                      setOpen(false);
                    }}
                    className={`w-full text-left px-4 py-2.5 rounded-full text-sm transition ${
                      current === c.key
                        ? "bg-[#B67F8F]/15 text-[#B67F8F]"
                        : "text-[#5C4A3D] hover:bg-white/60"
                    }`}
                  >
                    {c.label}
                  </button>
                ))}
              </div>

              <button
                onClick={() => setOpen(false)}
                className="mt-5 w-full rounded-full bg-[#4A3A2E] py-2.5 text-[#FBF4E9] text-xs tracking-wide"
              >
                close
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}