"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { useState } from "react";

const factions = [
  {
    name: "Iron Legion",
    description: "Forged in the fires of Mount Vulkan, the Iron Legion commands the mightiest armies of the realm. Their steel-clad warriors know no fear.",
    color: "from-gray-600 to-gray-800",
    accent: "border-gray-400",
    image: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=600&q=80",
  },
  {
    name: "Crimson Order",
    description: "Masters of dark magic and forbidden arts, the Crimson Order wields powers that terrify even the bravest souls. Their crimson banners strike dread.",
    color: "from-red-700 to-red-900",
    accent: "border-red-500",
    image: "https://images.unsplash.com/photo-1514539079130-25950c84af65?w=600&q=80",
  },
  {
    name: "Golden Dynasty",
    description: "Descendants of the sun god Ra, the Golden Dynasty brings divine light to the battlefield. Their golden armor shines with holy power.",
    color: "from-yellow-600 to-orange-600",
    accent: "border-yellow-400",
    image: "https://images.unsplash.com/photo-1550684848-fac1c5b4e853?w=600&q=80",
  },
  {
    name: "Shadow Covenant",
    description: "Operating from the depths of the Void, the Shadow Covenant strikes from darkness. Their assassins are legends whispered in fear.",
    color: "from-purple-900 to-slate-900",
    accent: "border-purple-500",
    image: "https://images.unsplash.com/photo-1509347528160-9a9e33742cdb?w=600&q=80",
  },
];

export default function Factions() {
  const [hoveredFaction, setHoveredFaction] = useState<number | null>(null);

  return (
    <section id="factions" className="relative py-32 bg-gradient-to-b from-black via-red-950/20 to-black">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <p className="text-orange-400 font-bold uppercase tracking-[0.2em] mb-4 text-glow-gold">
            Choose Your Allegiance
          </p>
          <h2 className="text-5xl md:text-7xl font-black text-white mb-6 text-glow">
            Four Kingdoms
          </h2>
          <p className="text-xl text-gray-400 max-w-3xl mx-auto">
            Each faction commands unique powers, legendary heroes, and ancient technologies.
            Your choice will shape the fate of the realm.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8">
          {factions.map((faction, index) => (
            <motion.div
              key={faction.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              onHoverStart={() => setHoveredFaction(index)}
              onHoverEnd={() => setHoveredFaction(null)}
              className={`group relative overflow-hidden rounded-2xl border-2 ${faction.accent} box-glow cursor-pointer transition-all duration-500 ${
                hoveredFaction === index ? "scale-105" : ""
              }`}
            >
              <div className={`absolute inset-0 bg-gradient-to-br ${faction.color} opacity-80`} />
              <Image
                src={faction.image}
                alt={faction.name}
                fill
                className="object-cover mix-blend-overlay opacity-60 group-hover:opacity-40 transition-opacity"
              />
              <div className="relative z-10 p-8">
                <h3 className="text-3xl font-black text-white mb-4 text-glow-gold">
                  {faction.name}
                </h3>
                <p className="text-lg text-gray-200 leading-relaxed">
                  {faction.description}
                </p>
                <motion.div
                  initial={{ width: 0 }}
                  whileInView={{ width: "100%" }}
                  className="h-1 bg-gradient-to-r from-transparent via-white to-transparent mt-6"
                />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
