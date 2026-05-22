"use client";

import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";

export default function WorldMapSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const regions = [
    { name: "Ironhold Citadel", x: 25, y: 30, faction: "Iron Legion" },
    { name: "Shadowmere", x: 70, y: 45, faction: "Shadow Covenant" },
    { name: "Flamepeak Sanctuary", x: 45, y: 65, faction: "Flameborn" },
    { name: "Stormspire", x: 80, y: 20, faction: "Storm Guard" },
    { name: "The Voidlands", x: 15, y: 75, faction: "Neutral" },
    { name: "Dragon's Roost", x: 55, y: 25, faction: "Contested" },
  ];

  return (
    <section id="worldmap" ref={ref} className="relative py-32 bg-black">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-red-950/10 to-transparent" />
      
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <p className="text-amber-500 text-sm tracking-[0.3em] mb-4 font-semibold">
            EXPLORE THE REALMS
          </p>
          <h2 className="text-5xl md:text-6xl font-black text-glow text-white mb-6">
            WORLD MAP
          </h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            Discover the vast territories and ancient battlegrounds
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={isInView ? { opacity: 1, scale: 1 } : {}}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="relative aspect-[16/9] bg-gradient-to-br from-gray-900 via-black to-gray-900 border-2 border-border/30 rounded-sm overflow-hidden"
        >
          {/* Map Background Pattern */}
          <div className="absolute inset-0 opacity-20">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_40%,rgba(220,38,38,0.3),transparent_50%)]" />
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_60%,rgba(251,191,36,0.2),transparent_50%)]" />
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_80%,rgba(139,92,246,0.2),transparent_50%)]" />
          </div>

          {/* Grid Lines */}
          <div className="absolute inset-0">
            {[...Array(8)].map((_, i) => (
              <div
                key={i}
                className="absolute w-full h-px bg-border/20"
                style={{ top: `${(i + 1) * 12.5}%` }}
              />
            ))}
            {[...Array(12)].map((_, i) => (
              <div
                key={i}
                className="absolute h-full w-px bg-border/20"
                style={{ left: `${(i + 1) * 8.33}%` }}
              />
            ))}
          </div>

          {/* Region Markers */}
          {regions.map((region, index) => (
            <motion.div
              key={region.name}
              initial={{ opacity: 0, scale: 0 }}
              animate={isInView ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 0.5, delay: 0.4 + index * 0.1 }}
              className="absolute group cursor-pointer"
              style={{ left: `${region.x}%`, top: `${region.y}%` }}
            >
              <motion.div
                whileHover={{ scale: 1.2 }}
                className="relative"
              >
                <div className="w-4 h-4 bg-red-600 rounded-full box-glow" />
                <div className="absolute inset-0 w-4 h-4 bg-red-600 rounded-full animate-ping opacity-50" />
              </motion.div>
              
              <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300 whitespace-nowrap">
                <div className="bg-black/90 border border-border/50 px-4 py-2 rounded-sm">
                  <p className="text-white font-bold text-sm">{region.name}</p>
                  <p className="text-amber-500 text-xs">{region.faction}</p>
                </div>
              </div>
            </motion.div>
          ))}

          {/* Compass */}
          <div className="absolute bottom-4 right-4 w-16 h-16 border-2 border-border/30 rounded-full flex items-center justify-center">
            <div className="text-center">
              <div className="text-amber-500 text-xs font-bold">N</div>
              <div className="w-px h-4 bg-border/50 mx-auto" />
              <div className="text-gray-500 text-xs">S</div>
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="mt-8 flex flex-wrap justify-center gap-4"
        >
          {["Iron Legion", "Shadow Covenant", "Flameborn", "Storm Guard"].map((faction) => (
            <div key={faction} className="flex items-center gap-2">
              <div className="w-3 h-3 bg-red-600 rounded-full" />
              <span className="text-gray-400 text-sm">{faction}</span>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
