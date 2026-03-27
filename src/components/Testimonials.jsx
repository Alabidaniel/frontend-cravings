import { motion } from "framer-motion";
import { FiStar } from "react-icons/fi";

const testimonials = [
  {
    quote: "This place is one of the best restaurants around the area. The meal is great.",
    name: "Uchechukwu Enem",
  },
  {
    quote: "It's a nice place to visit for a sumptuous meal. The services there are second to none.",
    name: "Festus Okpor",
  },
];

export default function Testimonials() {
  return (
    <section id="testimonials" className="py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="mb-10 sm:mb-12">
          <div className="inline-flex rounded-full border border-amber-400/30 bg-amber-400/10 px-4 py-2 text-xs uppercase tracking-[0.3em] text-amber-200">
            Testimonials
          </div>
          <h2 className="mt-4 text-3xl font-semibold text-white sm:text-4xl md:text-5xl">
            Loved by Lagos Foodies
          </h2>
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          {testimonials.map((t, i) => (
            <motion.article
              key={t.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 0.6, delay: i * 0.1 }}
              className="rounded-2xl border border-amber-400/30 bg-gradient-to-br from-amber-400/10 via-white/5 to-transparent p-6 shadow-2xl sm:p-8"
            >
              <div className="mb-4 flex items-center gap-1 text-amber-300">
                <FiStar />
                <FiStar />
                <FiStar />
                <FiStar />
                <FiStar className="text-amber-500" />
              </div>
              <p className="text-base text-white/80 sm:text-lg">“{t.quote}”</p>
              <p className="mt-6 text-sm uppercase tracking-[0.2em] text-amber-200">
                {t.name}
              </p>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
