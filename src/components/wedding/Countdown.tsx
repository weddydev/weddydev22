import { useEffect, useState } from "react";

const labels = ["Gün", "Saat", "Dakika", "Saniye"];

export function Countdown({ target }: { target: Date }) {
  const [now, setNow] = useState(() => Date.now());
  useEffect(() => {
    const i = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(i);
  }, []);

  const diff = Math.max(0, target.getTime() - now);
  const d = Math.floor(diff / 86400000);
  const h = Math.floor((diff / 3600000) % 24);
  const m = Math.floor((diff / 60000) % 60);
  const s = Math.floor((diff / 1000) % 60);
  const values = [d, h, m, s];

  return (
    <div className="flex items-center justify-center gap-3 md:gap-6">
      {values.map((v, i) => (
        <div key={labels[i]} className="text-center">
          <div className="ornament-frame rounded-md bg-ivory/70 backdrop-blur-sm px-4 py-3 md:px-6 md:py-5 min-w-[68px] md:min-w-[96px]">
            <div className="font-display text-3xl md:text-5xl text-gold-foil tabular-nums">
              {String(v).padStart(2, "0")}
            </div>
          </div>
          <div className="mt-2 text-[10px] md:text-xs tracking-[0.3em] uppercase text-muted-foreground font-sans">
            {labels[i]}
          </div>
        </div>
      ))}
    </div>
  );
}