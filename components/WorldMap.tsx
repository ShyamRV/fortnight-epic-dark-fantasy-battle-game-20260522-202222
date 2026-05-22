"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { useState } from "react";

const regions = [
  { name: "Iron Peaks", x: 20, y: 30, faction: "Iron Legion", description: "Mountain fortresses and endless mines" },
  { name: "Crimson Wastes", x: 60, y: 50, faction: "Crimson Order", description: "Desert of dark magic and ancient ruins" },
  { name: "Sunfire Plains", x: 35, y: 70, faction: "Golden Dynasty", description: "Golden fields and divine temples" },
  { name: "Shadow Veil", x: 75, y: 25, faction: "Shadow Covenant", description: "Eternal darkness and hidden assassins" },
  { name: "Dragon's Spine", x: 50, y: 40, faction: "Neutral", description: "Where dragons nest and legends are born" },
];

export default function WorldMap() {
  const [hoveredRegion, setHoveredRegion] = useState<number | null>(null);

  return (
    <section id="world" className="relative py-32 bg-gradient-to-b from-black via-slate-950/30 to-black">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <p className="text-orange-400 font-bold uppercase tracking-[0.2em] mb-4 text-glow-gold">
            Explore the Realm
          </p>
          <h2 className="text-5xl md:text-7xl font-black text-white mb-6 text-glow">
            World Map
          </h2>
        </motion.div>

        <div className="relative">
          {/* Map Container */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative aspect-[16/9] rounded-2xl overflow-hidden box-glow"
          >
            <Image
              src="https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=1600&q=80"
              alt="Fantasy world map"
              fill
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />

            {/* Region Markers */}
            {regions.map((region, index) => (
              <motion.div
                key={region.name}
                initial={{ scale: 0 }}
                whileInView={{ scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="absolute cursor-pointer group"
                style={{ left: `${region.x}%`, top: `${region.y}%` }}
                onMouseEnter={() => setHoveredRegion(index)}
                onMouseLeave={() => setHoveredRegion(null)}
              >
                <motion.div
                  animate={hoveredRegion === index ? { scale: 1.5 } : { scale: 1 }}
                  className="w-4 h-4 bg-orange-500 rounded-full box-glow-gold relative z-10"
                />
                <motion.div
                  animate={hoveredRegion === index ? { scale: 2, opacity: 0 } : { scale: 1, opacity: 1 }}
                  transition={{ duration: 1, repeat: Infinity }}
                  className="absolute inset-0 bg-orange-500 rounded-full"
                />
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={hoveredRegion === index ? { opacity: 1, y: 0 } : { opacity: 0, y: 10 }}
                  className="absolute bottom-full left-1/2 -translate-x-1/2 mb-4 w-64 p-4 bg-black/90 backdrop-blur-sm rounded-xl border border-orange-500/50"
                >
                  <p className="text-orange-400 font-bold text-sm uppercase tracking-wider mb-1">
                    {region.faction}
                  </p>
                  <p className="text-white font-black text-lg mb-1">{region.name}</p>
                  <p className="text-gray-400 text-sm">{region.description}</p>
                </motion.div>
              </motion.div>
            ))}
          </motion.div>

          {/* Region List */}
          <div className="mt-8 grid grid-cols-2 md:grid-cols-5 gap-4">
            {regions.map((region, index) => (
              <motion.div
                key={region.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="p-4 bg-gradient-to-br from-gray-900/80 to-black/80 rounded-xl border border-red-900/30 hover:border-orange-500/50 transition-colors"
              >
                <p className="text-orange-400 text-xs font-bold uppercase tracking-wider mb-1">
                  {region.faction}
                </p>
                <p className="text-white font-bold">{region.name}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
