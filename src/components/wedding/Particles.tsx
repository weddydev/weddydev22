import { useMemo } from "react";

/** Floating golden dust + bokeh background. CSS-only for perf. */
export function Particles({ count = 28 }: { count?: number }) {
  const dust = useMemo(
    () =>
      Array.from({ length: count }).map((_, i) => ({
        left: Math.random() * 100,
        size: 2 + Math.random() * 5,
        delay: Math.random() * -25,
        duration: 18 + Math.random() * 22,
        opacity: 0.3 + Math.random() * 0.5,
        key: i,
      })),
    [count],
  );

  const bokeh = useMemo(
    () =>
      Array.from({ length: 8 }).map((_, i) => ({
        left: Math.random() * 100,
        top: Math.random() * 100,
        size: 80 + Math.random() * 180,
        delay: Math.random() * -10,
        key: i,
      })),
    [],
  );

  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden">
      {bokeh.map((b) => (
        <div
          key={`b${b.key}`}
          className="absolute rounded-full blur-3xl"
          style={{
            left: `${b.left}%`,
            top: `${b.top}%`,
            width: b.size,
            height: b.size,
            background:
              "radial-gradient(circle, oklch(0.85 0.13 85 / 0.35), transparent 70%)",
            animation: `twinkle ${10 + Math.random() * 8}s ease-in-out ${b.delay}s infinite`,
          }}
        />
      ))}
      {dust.map((d) => (
        <div
          key={`d${d.key}`}
          className="absolute rounded-full"
          style={{
            left: `${d.left}%`,
            bottom: 0,
            width: d.size,
            height: d.size,
            background:
              "radial-gradient(circle, oklch(0.92 0.14 85 / 0.9), oklch(0.78 0.13 80 / 0.2) 70%, transparent)",
            boxShadow: "0 0 8px oklch(0.85 0.15 85 / 0.6)",
            opacity: d.opacity,
            animation: `float-up ${d.duration}s linear ${d.delay}s infinite`,
          }}
        />
      ))}
    </div>
  );
}