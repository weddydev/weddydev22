import { useEffect, useRef, useState } from "react";
import { Music, VolumeX } from "lucide-react";
import { motion } from "framer-motion";

/** Floating elegant music toggle. Audio is silent by default. */
export function MusicToggle() {
  const ref = useRef<HTMLAudioElement | null>(null);
  const [on, setOn] = useState(false);

  useEffect(() => {
    const a = ref.current;
    if (!a) return;
    a.volume = 0.35;
    if (on) a.play().catch(() => {});
    else a.pause();
  }, [on]);

  return (
    <motion.button
      initial={{ opacity: 0, scale: 0 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ delay: 3, duration: 0.6 }}
      whileHover={{ scale: 1.08 }}
      whileTap={{ scale: 0.92 }}
      aria-label={on ? "Müziği kapat" : "Müziği çal"}
      onClick={() => setOn((v) => !v)}
      className="fixed bottom-6 right-6 z-50 w-12 h-12 md:w-14 md:h-14 rounded-full bg-ivory/90 backdrop-blur-md border border-[oklch(0.78_0.13_80)] flex items-center justify-center shadow-[0_10px_30px_-5px_oklch(0.4_0.05_65/0.4)]"
    >
      {on ? (
        <Music className="w-5 h-5 text-[oklch(0.45_0.06_65)] animate-pulse" />
      ) : (
        <VolumeX className="w-5 h-5 text-[oklch(0.45_0.06_65)]" />
      )}
      <audio
        ref={ref}
        loop
        preload="none"
        src="https://cdn.pixabay.com/audio/2023/10/30/audio_5e7e75e2f5.mp3"
      />
    </motion.button>
  );
}