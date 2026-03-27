import { FiInstagram, FiFacebook, FiTwitter } from "react-icons/fi";

export default function Footer() {
  return (
    <footer className="border-t border-white/10 bg-neutral-950">
      <div className="mx-auto grid max-w-7xl gap-8 px-4 py-12 sm:px-6 sm:py-16 md:grid-cols-2 xl:grid-cols-4">
        <div>
          <h3 className="text-lg font-semibold text-white sm:text-xl">
            <span className="text-amber-400">Cravings</span> and More
          </h3>
          <p className="mt-4 text-sm text-white/70">
            Ile Iwe Bustop, Egbe Rd, Alimosho, Lagos
          </p>
        </div>
        <div>
          <h4 className="text-sm uppercase tracking-[0.2em] text-amber-200">Services</h4>
          <ul className="mt-4 space-y-2 text-sm text-white/70">
            <li>Dine-in</li>
            <li>Drive-through</li>
            <li>Delivery</li>
          </ul>
        </div>
        <div>
          <h4 className="text-sm uppercase tracking-[0.2em] text-amber-200">Quick Links</h4>
          <ul className="mt-4 space-y-2 text-sm text-white/70">
            <li><a href="#about" className="hover:text-amber-300">About</a></li>
            <li><a href="#menu" className="hover:text-amber-300">Menu</a></li>
            <li><a href="#testimonials" className="hover:text-amber-300">Testimonials</a></li>
            <li><a href="#location" className="hover:text-amber-300">Location</a></li>
          </ul>
        </div>
        <div>
          <h4 className="text-sm uppercase tracking-[0.2em] text-amber-200">Social</h4>
          <div className="mt-4 flex gap-4 text-white/70">
            <a href="#" className="rounded-full border border-white/10 p-2 hover:text-amber-300"> <FiInstagram /> </a>
            <a href="#" className="rounded-full border border-white/10 p-2 hover:text-amber-300"> <FiFacebook /> </a>
            <a href="#" className="rounded-full border border-white/10 p-2 hover:text-amber-300"> <FiTwitter /> </a>
          </div>
        </div>
      </div>
      <div className="border-t border-white/10 py-6 text-center text-xs text-white/50">
        © {new Date().getFullYear()} Cravings and More. All rights reserved.
      </div>
    </footer>
  );
}
