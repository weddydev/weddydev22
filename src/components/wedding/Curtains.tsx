import { motion, AnimatePresence } from "framer-motion";
import { useEffect, useState } from "react";

interface Props {
  open: boolean;
  /** when true, render even after fully open (used for closing animation) */
  forceMount?: boolean;
  onOpened?: () => void;
}

const curtainStyle = {
  background: `
    repeating-linear-gradient(
      90deg,
      oklch(0.22 0.04 60) 0px,
      oklch(0.32 0.06 65) 14px,
      oklch(0.18 0.03 55) 28px,
      oklch(0.28 0.05 60) 42px
    )
  `,
  boxShadow: "inset -40px 0 80px oklch(0 0 0 / 0.55)",
};

export function Curtains({ open, forceMount, onOpened }: Props) {
  const [mounted, setMounted] = useState(true);

  useEffect(() => {
    if (open && !forceMount) {
      const t = setTimeout(() => {
        setMounted(false);
        onOpened?.();
      }, 2600);
      return () => clearTimeout(t);
    }
  }, [open, forceMount, onOpened]);

  return (
    <AnimatePresence>
      {(mounted || forceMount) && (
        <motion.div
          key="curtains"
          className="fixed inset-0 z-[100] pointer-events-none"
          initial={false}
          exit={{ opacity: 0, transition: { duration: 0.8 } }}
        >
          {/* Monogram glow behind curtains */}
          <div className="absolute inset-0 flex items-center justify-center bg-[oklch(0.08_0.02_60)]">
            <motion.div
              initial={{ opacity: 0, scale: 0.6 }}
              animate={{ opacity: open ? 1 : 0.3, scale: 1 }}
              transition={{ duration: 1.4, ease: "easeOut" }}
              className="text-center"
            >
              <div
                className="font-script text-7xl md:text-9xl text-gold-foil"
                style={{ filter: "drop-shadow(0 0 30px oklch(0.78 0.13 80 / 0.6))" }}
              >
                Z &amp; M
              </div>
              <div className="mt-4 font-display tracking-[0.5em] text-xs md:text-sm text-[oklch(0.78_0.13_80)] ">
                ZEYNEP &middot; MEHMET
              </div>
            </motion.div>
          </div>

          {/* Left curtain */}
          <motion.div
            initial={{ x: 0 }}
            animate={{ x: open ? "-102%" : 0 }}
            transition={{ duration: 2.4, ease: [0.76, 0, 0.24, 1], delay: open ? 0.6 : 0 }}
            className="absolute inset-y-0 left-0 w-1/2 origin-left"
            style={curtainStyle}
          >
            <div
              className="absolute inset-y-0 right-0 w-3"
              style={{
                background:
                  "linear-gradient(90deg, transparent, oklch(0.78 0.13 80 / 0.9))",
              }}
            />
          </motion.div>

          {/* Right curtain */}
          <motion.div
            initial={{ x: 0 }}
            animate={{ x: open ? "102%" : 0 }}
            transition={{ duration: 2.4, ease: [0.76, 0, 0.24, 1], delay: open ? 0.6 : 0 }}
            className="absolute inset-y-0 right-0 w-1/2 origin-right"
            style={curtainStyle}
          >
            <div
              className="absolute inset-y-0 left-0 w-3"
              style={{
                background:
                  "linear-gradient(270deg, transparent, oklch(0.78 0.13 80 / 0.9))",
              }}
            />
          </motion.div>

          {/* Top valance */}
          <div
            className="absolute top-0 inset-x-0 h-6 z-10"
            style={{
              background:
                "linear-gradient(180deg, oklch(0.55 0.13 70), oklch(0.78 0.13 80), oklch(0.4 0.08 65))",
            }}
          />
        </motion.div>
      )}
    </AnimatePresence>
  );
}