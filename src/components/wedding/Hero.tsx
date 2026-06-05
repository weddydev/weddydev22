import { motion } from "framer-motion";
import heroBg from "@/assets/hero-bg.jpg";
import { Countdown } from "./Countdown";
import { Ornament } from "./Ornament";

const WEDDING_DATE = new Date("2026-09-12T19:00:00+03:00");

function Letter({ char, i }: { char: string; i: number }) {
  return (
    <motion.span
      initial={{ opacity: 0, y: 30, filter: "blur(8px)" }}
      animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
      transition={{ delay: 0.3 + i * 0.06, duration: 0.9, ease: "easeOut" }}
      className="inline-block"
    >
      {char === " " ? "\u00A0" : char}
    </motion.span>
  );
}

function AnimatedName({ text }: { text: string }) {
  return (
    <span className="inline-block">
      {text.split("").map((c, i) => (
        <Letter key={i} char={c} i={i} />
      ))}
    </span>
  );
}

export function Hero() {
  return (
    <section className="relative min-h-[100svh] w-full overflow-hidden flex items-center justify-center px-4 py-20">
      {/* Background */}
      <div className="absolute inset-0">
        <img
          src={heroBg}
          alt=""
          width={1920}
          height={1080}
          className="h-full w-full object-cover scale-110"
        />
        <div className="absolute inset-0 bg-ivory/75" />
      </div>

      {/* Unfolding invitation card */}
      <motion.div
        initial={{ opacity: 0, rotateX: 90, y: 60 }}
        animate={{ opacity: 1, rotateX: 0, y: 0 }}
        transition={{ duration: 1.6, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
        style={{ transformPerspective: 1200 }}
        className="relative z-10 w-full max-w-3xl"
      >
        <div className="ornament-frame relative rounded-sm bg-ivory/85 backdrop-blur-md px-6 md:px-16 py-14 md:py-20 text-center overflow-hidden">
          {/* Light reflection */}
          <motion.div
            initial={{ x: "-120%" }}
            animate={{ x: "120%" }}
            transition={{ duration: 4, delay: 2, repeat: Infinity, repeatDelay: 6, ease: "easeInOut" }}
            className="absolute inset-y-0 w-1/2 pointer-events-none"
            style={{
              background:
                "linear-gradient(115deg, transparent, oklch(1 0 0 / 0.6), transparent)",
            }}
          />

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6 }}
            className="text-xs md:text-sm tracking-[0.55em] uppercase text-[oklch(0.55_0.1_70)] font-sans"
          >
            Düğün Davetiyesi
          </motion.p>

          <Ornament className="mx-auto mt-6 w-48 md:w-64 text-[oklch(0.62_0.13_70)]" />

          <h1 className="mt-6 font-script text-6xl md:text-8xl leading-[0.9] text-gold-foil">
            <AnimatedName text="Zeynep" />
            <span className="block font-serif italic text-3xl md:text-4xl text-[oklch(0.45_0.04_60)] my-2 md:my-3">
              &amp;
            </span>
            <AnimatedName text="Mehmet" />
          </h1>

          <Ornament className="mx-auto mt-6 w-48 md:w-64 text-[oklch(0.62_0.13_70)] rotate-180" />

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.6, duration: 1 }}
            className="mt-8 mx-auto max-w-xl font-serif italic text-base md:text-xl text-foreground/85 leading-relaxed"
          >
            "Allah'ın izni ve ailelerimizin duasıyla mutluluğa ilk adımımızı atıyoruz."
          </motion.p>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 2 }}
            className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-6 text-sm md:text-base"
          >
            <div>
              <p className="text-[10px] md:text-xs tracking-[0.4em] uppercase text-muted-foreground">Tarih</p>
              <p className="mt-2 font-display text-lg md:text-2xl text-foreground">12 Eylül 2026</p>
              <p className="font-serif italic text-muted-foreground">Cumartesi · 19:00</p>
            </div>
            <div>
              <p className="text-[10px] md:text-xs tracking-[0.4em] uppercase text-muted-foreground">Mekân</p>
              <p className="mt-2 font-display text-lg md:text-2xl text-foreground">Çırağan Sarayı</p>
              <p className="font-serif italic text-muted-foreground">Beşiktaş, İstanbul</p>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 2.4 }}
            className="mt-10"
          >
            <Countdown target={WEDDING_DATE} />
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 2.8 }}
            className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-3"
          >
            <a
              href="#hikayemiz"
              className="group relative inline-flex items-center justify-center px-8 py-3.5 font-sans tracking-[0.25em] uppercase text-xs text-ivory bg-[oklch(0.4_0.05_65)] hover:bg-[oklch(0.3_0.05_65)] transition-all duration-500 overflow-hidden"
            >
              <span className="absolute inset-0 ornament-frame opacity-60" />
              <span className="relative">Davetiyeyi Aç</span>
            </a>
            <a
              href="#rsvp"
              className="inline-flex items-center justify-center px-8 py-3.5 font-sans tracking-[0.25em] uppercase text-xs text-[oklch(0.4_0.05_65)] border border-[oklch(0.62_0.13_70)] hover:bg-[oklch(0.62_0.13_70)] hover:text-ivory transition-all duration-500"
            >
              Katılım Durumu
            </a>
          </motion.div>
        </div>
      </motion.div>

      {/* Scroll cue */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 3.2 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 text-[oklch(0.55_0.1_70)] text-xs tracking-[0.4em] uppercase"
      >
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          Aşağı Kaydır
        </motion.div>
      </motion.div>
    </section>
  );
}