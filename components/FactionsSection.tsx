"use client";

import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";

export default function FactionsSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const factions = [
    {
      name: "Iron Legion",
      motto: "Steel Forged in Blood",
      color: "from-gray-600 to-gray-800",
      description: "The mightiest military force in all the realms. Their armies have never known defeat.",
      strengths: ["Unbreakable Defense", "Master Strategists", "Legendary Blacksmiths"],
    },
    {
      name: "Shadow Covenant",
      motto: "Darkness is Our Ally",
      color: "from-purple-900 to-black",
      description: "Mystical warriors who wield forbidden arts. They strike from the shadows without warning.",
      strengths: ["Stealth Tactics", "Dark Magic", "Assassination Arts"],
    },
    {
      name: "Flameborn",
      motto: "Born of Eternal Fire",
      color: "from-orange-600 to-red-800",
      description: "Descendants of the Phoenix, they command the flames of creation and destruction.",
      strengths: ["Fire Manipulation", "Immortal Warriors", "Phoenix Rebirth"],
    },
    {
      name: "Storm Guard",
      motto: "Thunder is Our War Cry",
      color: "from-blue-700 to-cyan-900",
      description: "Sky warriors who ride lightning and command the winds of battle.",
      strengths: ["Aerial Combat", "Weather Control", "Lightning Strikes"],
    },
  ];

  return (
    <section id="factions" ref={ref} className="relative py-32 bg-black">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-red-950/10 to-transparent" />
      
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-20"
        >
          <p className="text-amber-500 text-sm tracking-[0.3em] mb-4 font-semibold">
            CHOOSE YOUR ALLEGIANCE
          </p>
          <h2 className="text-5xl md:text-6xl font-black text-glow text-white mb-6">
            FACTIONS
          </h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            Four mighty kingdoms wage war for control of the realms
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8">
          {factions.map((faction, index) => (
            <motion.div
              key={faction.name}
              initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.8, delay: index * 0.15 }}
              className="group relative overflow-hidden rounded-sm border border-border/30 hover:border-red-600/50 transition-all duration-500"
            >
              <div className={`absolute inset-0 bg-gradient-to-br ${faction.color} opacity-30 group-hover:opacity-50 transition-opacity duration-500`} />
              
              <div className="relative p-8">
                <h3 className="text-3xl font-black text-white mb-2 text-glow-gold">
                  {faction.name}
                </h3>
                <p className="text-amber-500 text-sm tracking-wider mb-4">
                  {faction.motto}
                </p>
                <p className="text-gray-300 mb-6 leading-relaxed">
                  {faction.description}
                </p>
                
                <div className="space-y-2">
                  <p className="text-xs text-gray-500 uppercase tracking-wider">Strengths</p>
                  {faction.strengths.map((strength) => (
                    <div key={strength} className="flex items-center gap-2">
                      <div className="w-1.5 h-1.5 bg-red-600 rounded-full" />
                      <span className="text-gray-400 text-sm">{strength}</span>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
