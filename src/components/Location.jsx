import { motion } from "framer-motion";
import { FiMapPin, FiClock, FiTruck } from "react-icons/fi";

export default function Location() {
  return (
    <section id="location" className="py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="mb-10 flex flex-wrap items-end justify-between gap-6 sm:mb-12">
          <div>
            <div className="inline-flex rounded-full border border-amber-400/30 bg-amber-400/10 px-4 py-2 text-xs uppercase tracking-[0.3em] text-amber-200">
              Location
            </div>
            <h2 className="mt-4 text-3xl font-semibold text-white sm:text-4xl md:text-5xl">
              Find Us in Alimosho
            </h2>
          </div>
          <a
            href="https://www.google.com/maps?q=Ile%20Iwe%20Bustop%20Egbe%20Rd%20Alimosho%20Lagos"
            className="inline-flex min-h-12 items-center gap-2 rounded-full bg-amber-400 px-6 py-3 text-sm font-semibold text-neutral-950 transition hover:bg-amber-300"
          >
            <FiMapPin />
            Get Directions
          </a>
        </div>

        <div className="grid gap-8 lg:grid-cols-[1.2fr_0.8fr]">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.6 }}
            className="overflow-hidden rounded-2xl border border-white/10 bg-white/5 shadow-2xl"
          >
            <iframe
              title="Cravings and More Map"
              src="https://www.google.com/maps?q=Ile%20Iwe%20Bustop%20Egbe%20Rd%20Alimosho%20Lagos&output=embed"
              className="h-[320px] w-full sm:h-[420px]"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="rounded-2xl border border-white/10 bg-white/5 p-6 shadow-2xl sm:p-8"
          >
            <div className="space-y-6 text-white/80">
              <div className="flex items-start gap-3">
                <FiMapPin className="mt-1 text-amber-300" />
                <div>
                  <p className="text-sm uppercase tracking-[0.2em] text-amber-200">Address</p>
                  <p className="mt-2 text-white">Ile Iwe Bustop, Egbe Rd, Alimosho, Lagos</p>
                  <p className="mt-1 text-sm text-white/60">Plus Code: G7VG+M9 Agege</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <FiClock className="mt-1 text-amber-300" />
                <div>
                  <p className="text-sm uppercase tracking-[0.2em] text-amber-200">Opening Hours</p>
                  <p className="mt-2 text-white">Opens 8AM Daily</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <FiTruck className="mt-1 text-amber-300" />
                <div>
                  <p className="text-sm uppercase tracking-[0.2em] text-amber-200">Services</p>
                  <p className="mt-2 text-white">Dine-in | Drive-through | Delivery</p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
