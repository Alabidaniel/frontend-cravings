import { useEffect } from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import MenuHighlights from "./components/MenuHighlights";
import Stats from "./components/Stats";
import WhyChooseUs from "./components/WhyChooseUs";
import Testimonials from "./components/Testimonials";
import Location from "./components/Location";
import Footer from "./components/Footer";

export default function App() {
  useEffect(() => {
    document.documentElement.style.scrollBehavior = "smooth";
    document.title = "Cravings and More | Fast Food in Alimosho";

    const ensureMeta = (name, content) => {
      let tag = document.querySelector(`meta[name="${name}"]`);
      if (!tag) {
        tag = document.createElement("meta");
        tag.setAttribute("name", name);
        document.head.appendChild(tag);
      }
      tag.setAttribute("content", content);
    };

    ensureMeta(
      "description",
      "Cravings and More is one of the most loved fast-food restaurants in Alimosho, Lagos. Dine-in, drive-through and delivery available."
    );

    return () => {
      document.documentElement.style.scrollBehavior = "";
    };
  }, []);

  return (
    <div className="min-h-screen overflow-x-hidden bg-neutral-950 text-white">
      <Navbar />
      <main>
        <Hero />
        <div className="relative">
          <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_top,_rgba(245,158,11,0.15),_transparent_55%)]" />
          <About />
          <MenuHighlights />
          <Stats />
          <WhyChooseUs />
          <Testimonials />
          <Location />
        </div>
      </main>
      <Footer />
    </div>
  );
}
