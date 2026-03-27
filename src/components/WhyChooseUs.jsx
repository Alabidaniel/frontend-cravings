import { motion } from "framer-motion";
import { FiClock, FiSmile, FiTruck } from "react-icons/fi";

const points = [
  {
    title: "Drive-through Convenience",
    desc: "Seamless pickup designed for Lagos pace and precision.",
    icon: FiTruck,
  },
  {
    title: "Fast & Friendly Service",
    desc: "Warm hospitality with swift, premium service every time.",
    icon: FiSmile,
  },
  {
    title: "Affordable Meals (₦1,000 – ₦10,000)",
    desc: "Luxury flavors without the luxury price tag.",
    icon: FiClock,
  },
];

export default function WhyChooseUs() {
  return (
    <section id="why" className="py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="mb-10 flex flex-wrap items-end justify-between gap-6 sm:mb-12">
          <div>
            <div className="inline-flex rounded-full border border-amber-400/30 bg-amber-400/10 px-4 py-2 text-xs uppercase tracking-[0.3em] text-amber-200">
              Why Choose Us
            </div>
            <h2 className="mt-4 text-3xl font-semibold text-white sm:text-4xl md:text-5xl">
              Crafted for Lagos Cravings
            </h2>
          </div>
          <p className="max-w-xl text-sm text-white/70 sm:text-base">
            Premium taste, dependable speed, and generous portions built for daily satisfaction.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          {points.map((point, idx) => {
            const Icon = point.icon;
            return (
              <motion.article
                key={point.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.4 }}
                transition={{ duration: 0.6, delay: idx * 0.1 }}
                className="rounded-2xl border border-white/10 bg-white/5 p-6 shadow-xl"
              >
                <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-amber-400/15 text-amber-300">
                  <Icon size={22} />
                </div>
                <h3 className="text-xl font-semibold text-white">{point.title}</h3>
                <p className="mt-2 text-sm text-white/70">{point.desc}</p>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
