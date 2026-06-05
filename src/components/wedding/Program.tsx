import { motion } from "framer-motion";
import { SectionHeader } from "./SectionHeader";

const program = [
  { time: "18:30", title: "Karşılama", desc: "Misafirlerin sıcak bir tebessümle karşılanması." },
  { time: "19:00", title: "Nikâh Töreni", desc: "Sevgi yeminlerinin edildiği o özel an." },
  { time: "20:00", title: "Yemek", desc: "Geleneksel Türk mutfağından seçkin lezzetler." },
  { time: "22:00", title: "Pasta Kesimi", desc: "Tatlı bir anın paylaşıldığı zarif tören." },
  { time: "22:30", title: "Eğlence", desc: "Sabaha dek süren müzik, dans ve neşe." },
];

export function Program() {
  return (
    <section className="relative py-28 md:py-40 px-4 bg-[oklch(0.96_0.02_85)]">
      <div className="max-w-3xl mx-auto">
        <SectionHeader eyebrow="Program" title="Gecenin Akışı" />

        <div className="relative mt-16">
          <div
            className="absolute left-[68px] md:left-[88px] top-2 bottom-2 w-px"
            style={{
              background:
                "linear-gradient(180deg, transparent, oklch(0.78 0.13 80 / 0.6), transparent)",
            }}
          />

          <ul className="space-y-10">
            {program.map((p, i) => (
              <motion.li
                key={p.title}
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.4 }}
                transition={{ duration: 0.7, delay: i * 0.08 }}
                className="relative grid grid-cols-[80px_24px_1fr] md:grid-cols-[100px_24px_1fr] gap-4 items-start"
              >
                <div className="text-right font-display text-xl md:text-2xl text-[oklch(0.45_0.06_65)] tabular-nums pt-1">
                  {p.time}
                </div>
                <div className="relative flex justify-center pt-2">
                  <div className="w-3 h-3 rounded-full bg-[oklch(0.78_0.13_80)] ring-4 ring-ivory" />
                </div>
                <div>
                  <h3 className="font-script text-3xl md:text-4xl text-gold-foil leading-none">
                    {p.title}
                  </h3>
                  <p className="mt-2 font-serif italic text-muted-foreground">
                    {p.desc}
                  </p>
                </div>
              </motion.li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}