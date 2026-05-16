import { useEffect, useRef, useState } from "react";
import { motion, useInView } from "framer-motion";

const stats = [
  { value: 70, suffix: "+", label: "Prosthetics fitted" },
  { value: 6000, suffix: "+", label: "Students reached" },
  { value: 200, suffix: "+", label: "Schools partnered" },
  { value: 5, suffix: "", label: "Hospital partners" },
];

const Counter = ({ to, suffix }: { to: number; suffix: string }) => {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-20%" });
  const [n, setN] = useState(0);

  useEffect(() => {
    if (!inView) return;
    const duration = 1400;
    const start = performance.now();
    let raf = 0;
    const tick = (t: number) => {
      const p = Math.min(1, (t - start) / duration);
      const eased = 1 - Math.pow(1 - p, 3);
      setN(Math.round(to * eased));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [inView, to]);

  return (
    <span ref={ref}>
      {n.toLocaleString()}
      {suffix}
    </span>
  );
};

const ImpactCounters = () => (
  <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
    {stats.map((s) => (
      <motion.div
        key={s.label}
        initial={{ opacity: 0, y: 12 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-30px" }}
        transition={{ duration: 0.4 }}
        className="rounded-lg border border-border/60 bg-card p-4"
      >
        <div className="text-3xl md:text-4xl font-bold tracking-tight text-foreground">
          <Counter to={s.value} suffix={s.suffix} />
        </div>
        <p className="mt-1 text-xs font-medium uppercase tracking-wider text-muted-foreground">
          {s.label}
        </p>
      </motion.div>
    ))}
  </div>
);

export default ImpactCounters;