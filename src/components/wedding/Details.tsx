import { motion } from "framer-motion";
import { CalendarHeart, Clock, MapPin, Map } from "lucide-react";
import { SectionHeader } from "./SectionHeader";

const cards = [
  { icon: CalendarHeart, label: "Tarih", value: "12 Eylül 2026", sub: "Cumartesi" },
  { icon: Clock, label: "Saat", value: "19:00", sub: "Karşılama 18:30" },
  { icon: MapPin, label: "Mekân", value: "Çırağan Sarayı", sub: "Beşiktaş, İstanbul" },
  { icon: Map, label: "Konum", value: "Haritada Aç", sub: "Yol tarifi alın", href: "https://maps.google.com/?q=Ciragan+Palace+Istanbul" },
];

export function Details() {
  return (
    <section className="relative py-28 md:py-40 px-4 bg-[oklch(0.96_0.02_85)]">
      <div className="max-w-6xl mx-auto">
        <SectionHeader
          eyebrow="Davet Detayları"
          title="O Özel Gün"
          subtitle="Aşkımızı kutlayacağımız anın detayları."
        />

        <div className="mt-16 grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
          {cards.map((c, i) => {
            const Icon = c.icon;
            const inner = (
              <motion.div
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.7, delay: i * 0.1 }}
                whileHover={{ y: -8 }}
                className="ornament-frame group relative h-full rounded-sm bg-ivory p-6 md:p-8 text-center transition-shadow duration-500 hover:shadow-[0_30px_60px_-20px_oklch(0.78_0.13_80/0.4)]"
              >
                <motion.div
                  animate={{ y: [0, -6, 0] }}
                  transition={{ duration: 4 + i, repeat: Infinity, ease: "easeInOut" }}
                  className="inline-flex items-center justify-center w-14 h-14 rounded-full mb-4"
                  style={{
                    background:
                      "radial-gradient(circle, oklch(0.92 0.08 85), oklch(0.85 0.1 80))",
                  }}
                >
                  <Icon className="w-6 h-6 text-[oklch(0.4_0.06_65)]" strokeWidth={1.4} />
                </motion.div>
                <p className="text-[10px] tracking-[0.4em] uppercase text-[oklch(0.55_0.1_70)] font-sans">
                  {c.label}
                </p>
                <p className="mt-2 font-display text-lg md:text-2xl text-foreground">
                  {c.value}
                </p>
                <p className="mt-1 font-serif italic text-muted-foreground text-sm">
                  {c.sub}
                </p>
              </motion.div>
            );
            return c.href ? (
              <a key={c.label} href={c.href} target="_blank" rel="noreferrer">
                {inner}
              </a>
            ) : (
              <div key={c.label}>{inner}</div>
            );
          })}
        </div>
      </div>
    </section>
  );
}