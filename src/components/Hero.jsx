import { motion } from "framer-motion";
import { FiArrowUpRight, FiMapPin, FiStar } from "react-icons/fi";

export default function Hero() {
  return (
    <section id="home" className="relative min-h-screen">
      <div className="absolute inset-0">
        <img
          src="https://images.unsplash.com/photo-1504674900247-0877df9cc836?q=80&w=2000&auto=format&fit=crop"
          alt="Cravings and More"
          className="h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-neutral-950/70" />
        <div className="absolute inset-0 bg-gradient-to-t from-neutral-950 via-neutral-950/40 to-neutral-950/10" />
      </div>

      <div className="relative z-10 mx-auto flex min-h-screen max-w-7xl items-center px-4 pb-12 pt-28 sm:px-6 sm:pb-16">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, ease: "easeOut" }}
          className="max-w-2xl"
        >
          <div className="mb-4 inline-flex max-w-full items-center gap-2 rounded-full border border-amber-400/30 bg-amber-400/10 px-3 py-2 text-xs text-amber-200 sm:px-4 sm:text-sm">
            <FiStar className="text-amber-300" />
            4.3 ★ (442 Reviews)
          </div>
          <h1 className="text-4xl font-semibold leading-tight tracking-tight text-white sm:text-5xl md:text-7xl">
            Cravings and More
          </h1>
          <p className="mt-4 max-w-xl text-base text-white/80 sm:text-lg md:text-2xl">
            Where Every Craving Meets Satisfaction
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:gap-4">
            <a
              href="#menu"
              className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-amber-400 px-6 py-3 text-sm font-semibold text-neutral-950 transition hover:bg-amber-300"
            >
              View Menu
              <FiArrowUpRight />
            </a>
            <a
              href="#location"
              className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full border border-white/15 bg-white/5 px-6 py-3 text-sm font-semibold text-white transition hover:bg-white/10"
            >
              Order Now
              <FiArrowUpRight />
            </a>
            <a
              href="#location"
              className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full border border-amber-400/30 bg-amber-400/10 px-6 py-3 text-sm font-semibold text-amber-200 transition hover:bg-amber-400/20"
            >
              <FiMapPin />
              Get Directions
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
