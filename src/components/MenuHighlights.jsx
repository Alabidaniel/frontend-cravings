import { motion } from "framer-motion";

const items = [
  {
    title: "Rice & Beans with Fried Plantain",
    desc: "Hearty Nigerian classic with rich stew and sweet plantain.",
    price: "₦2,500 – ₦4,500",
    img: "https://images.unsplash.com/photo-1540189549336-e6e99c3679fe?q=80&w=1200&auto=format&fit=crop",
  },
  {
    title: "Basmati Jollof Rice with Snail",
    desc: "Smoky party jollof with tender snail and aromatic spices.",
    price: "₦4,500 – ₦7,500",
    img: "https://images.unsplash.com/photo-1604908176997-125f25cc6f3d?q=80&w=1200&auto=format&fit=crop",
  },
  {
    title: "Stir Fried Spaghetti with Chicken Sauce",
    desc: "Silky noodles tossed in savory sauce and grilled chicken.",
    price: "₦3,000 – ₦5,000",
    img: "https://images.unsplash.com/photo-1551183053-bf91a1d81141?q=80&w=1200&auto=format&fit=crop",
  },
  {
    title: "Afam with Smoked Salmon & Pounded Yam",
    desc: "Deep, spicy afam soup with premium smoked salmon.",
    price: "₦5,500 – ₦9,000",
    img: "https://images.unsplash.com/photo-1604329760661-e71dc83f8f26?q=80&w=1200&auto=format&fit=crop",
  },
  {
    title: "Yam Porridge with Fish & Chicken",
    desc: "Creamy yam porridge layered with protein-rich bites.",
    price: "₦3,000 – ₦5,500",
    img: "https://images.unsplash.com/photo-1504674900247-0877df9cc836?q=80&w=1200&auto=format&fit=crop",
  },
  {
    title: "Beef Sauce White Rice Combo",
    desc: "Fluffy white rice with slow-cooked peppered beef sauce.",
    price: "₦2,800 – ₦4,800",
    img: "https://images.unsplash.com/photo-1504674900247-0877df9cc836?q=80&w=1200&auto=format&fit=crop",
  },
  {
    title: "EBA and Okro",
    desc: "Classic swallow with rich okro and assorted proteins.",
    price: "₦2,500 – ₦4,500",
    img: "https://images.unsplash.com/photo-1604908176997-125f25cc6f3d?q=80&w=1200&auto=format&fit=crop",
  },
  {
    title: "Beef & Chicken Curry with Moi Moi",
    desc: "Fragrant curry with tender beef, chicken, and moi moi.",
    price: "₦4,000 – ₦6,500",
    img: "https://images.unsplash.com/photo-1551183053-bf91a1d81141?q=80&w=1200&auto=format&fit=crop",
  },
];

export default function MenuHighlights() {
  return (
    <section id="menu" className="py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="mb-10 flex flex-wrap items-end justify-between gap-6 sm:mb-12">
          <div>
            <div className="inline-flex rounded-full border border-amber-400/30 bg-amber-400/10 px-4 py-2 text-xs uppercase tracking-[0.3em] text-amber-200">
              Menu Highlights
            </div>
            <h2 className="mt-4 text-3xl font-semibold text-white sm:text-4xl md:text-5xl">
              Premium Lagos Comforts
            </h2>
          </div>
          <p className="max-w-xl text-sm text-white/70 sm:text-base">
            Signature dishes crafted for bold cravings, premium ingredients, and the perfect Lagos bite.
          </p>
        </div>

        <div className="grid gap-5 sm:gap-6 md:grid-cols-2 xl:grid-cols-4">
          {items.map((item) => (
            <motion.article
              key={item.title}
              whileHover={{ scale: 1.03 }}
              transition={{ type: "spring", stiffness: 300, damping: 20 }}
              className="group rounded-2xl border border-white/10 bg-white/5 p-4 shadow-xl hover:border-amber-400/40"
            >
              <div className="overflow-hidden rounded-2xl">
                <img
                  src={item.img}
                  alt={item.title}
                  className="h-48 w-full object-cover transition duration-500 group-hover:scale-110 sm:h-44"
                />
              </div>
              <div className="mt-4">
                <h3 className="text-base font-semibold text-white sm:text-lg">{item.title}</h3>
                <p className="mt-2 text-sm text-white/70">{item.desc}</p>
                <p className="mt-4 text-sm font-semibold text-amber-300">{item.price}</p>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
