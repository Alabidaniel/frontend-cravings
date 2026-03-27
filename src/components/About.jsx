import { motion } from "framer-motion";

export default function About() {
  return (
    <section id="about" className="py-20 sm:py-24">
      <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 sm:gap-12 sm:px-6 lg:grid-cols-2">
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.7 }}
        >
          <div className="inline-flex rounded-full border border-amber-400/30 bg-amber-400/10 px-4 py-2 text-xs uppercase tracking-[0.3em] text-amber-200">
            About Us
          </div>
          <h2 className="mt-4 text-3xl font-semibold text-white sm:text-4xl md:text-5xl">
            Premium Fast Food, Lagos Style
          </h2>
          <p className="mt-6 text-base text-white/70 sm:text-lg">
            Located at Ile Iwe Bustop along Egbe Road, Cravings and More is one of the most loved fast-food restaurants in Alimosho. With over 400 satisfied customers and a 4.3-star rating, we are known for generous portions, great taste, and excellent service.
          </p>
        </motion.div>
        <motion.div
          initial={{ opacity: 0, x: 40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.7 }}
          className="relative"
        >
          <div className="aspect-[4/3] overflow-hidden rounded-2xl border border-white/10 bg-white/5">
            <img
              src="https://images.unsplash.com/photo-1414235077428-338989a2e8c0?q=80&w=1600&auto=format&fit=crop"
              alt="Restaurant interior"
              className="h-full w-full object-cover"
            />
          </div>
          <div className="absolute -bottom-6 left-4 hidden rounded-2xl border border-amber-400/30 bg-neutral-950/90 px-6 py-5 text-sm text-white/80 shadow-2xl xl:block">
            Open daily from 8AM
          </div>
        </motion.div>
      </div>
    </section>
  );
}
