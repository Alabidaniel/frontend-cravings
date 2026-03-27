import { useEffect, useRef, useState } from "react";
import { animate, motion, useInView, useMotionValue } from "framer-motion";

const stats = [
  { label: "Happy Customers", value: 442, suffix: "+" },
  { label: "Star Rating", value: 4.3, suffix: "" },
  { label: "Popular Dishes", value: 8, suffix: "+" },
  { label: "Orders Monthly", value: 1000, suffix: "+" },
];

function StatCard({ value, label, suffix }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, amount: 0.5 });
  const motionValue = useMotionValue(0);
  const [displayValue, setDisplayValue] = useState(value % 1 === 0 ? "0" : "0.0");

  useEffect(() => {
    if (!inView) return;

    const unsubscribe = motionValue.on("change", (latest) => {
      setDisplayValue(value % 1 === 0 ? String(Math.round(latest)) : latest.toFixed(1));
    });

    const controls = animate(motionValue, value, { duration: 1.8, ease: "easeOut" });

    return () => {
      unsubscribe();
      controls.stop();
    };
  }, [inView, motionValue, value]);

  return (
    <div
      ref={ref}
      className="rounded-2xl border border-white/10 bg-white/5 px-6 py-8 text-center shadow-xl"
    >
      <motion.p className="text-4xl font-semibold text-amber-300">
        {displayValue}
        {suffix}
      </motion.p>
      <p className="mt-2 text-sm uppercase tracking-[0.2em] text-white/60">{label}</p>
    </div>
  );
}

export default function Stats() {
  return (
    <section className="py-16 sm:py-20">
      <div className="mx-auto grid max-w-7xl gap-4 px-4 sm:gap-6 sm:px-6 md:grid-cols-2 xl:grid-cols-4">
        {stats.map((stat) => (
          <StatCard key={stat.label} {...stat} />
        ))}
      </div>
    </section>
  );
}
