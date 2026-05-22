"use client";

import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";

export default function LoreSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const loreItems = [
    {
      title: "The First War",
      description: "Before time was measured, the Elder Gods clashed in a battle that shattered the heavens. From their fallen forms rose the first kingdoms, each bearing the scars of divine conflict.",
      icon: "⚔️",
    },
    {
      title: "The Age of Silence",
      description: "For a thousand years, darkness reigned. The great cities fell to ruin, their secrets buried beneath ash and stone. Only the whispers of ancient prophecies remained.",
      icon: "🌑",
    },
    {
      title: "The Awakening",
      description: "Now, the seals have broken. The old powers stir once more, and heroes from across the realms must unite to prevent the return of the Void King.",
      icon: "🔥",
    },
  ];

  return (
    <section id="lore" ref={ref} className="relative py-32 bg-gradient-smoke">
      <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1509248961895-40c1d7c5b5f5?w=1920&q=80')] bg-cover bg-center opacity-10" />
      
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-20"
        >
          <p className="text-amber-500 text-sm tracking-[0.3em] mb-4 font-semibold">
            THE LEGEND UNFOLDS
          </p>
          <h2 className="text-5xl md:text-6xl font-black text-glow text-white mb-6">
            ANCIENT LORE
          </h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            Discover the epic history that shaped the world of FORTNIGHT
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8">
          {loreItems.map((item, index) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 50 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: index * 0.2 }}
              className="bg-black/50 border border-border/30 p-8 rounded-sm hover:border-red-600/50 transition-all duration-500 group"
            >
              <div className="text-5xl mb-6 group-hover:scale-110 transition-transform duration-300">
                {item.icon}
              </div>
              <h3 className="text-2xl font-bold text-white mb-4 text-glow-gold">
                {item.title}
              </h3>
              <p className="text-gray-400 leading-relaxed">
                {item.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
