"use client";

import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";

export default function GameplaySection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const features = [
    {
      title: "Epic Large-Scale Battles",
      description: "Command armies of thousands in real-time warfare. Siege castles, defend strongholds, and conquer territories.",
      icon: "🏰",
    },
    {
      title: "Mythical Creature Combat",
      description: "Face legendary beasts from ancient lore. Dragons, phoenixes, and shadow stalkers await your challenge.",
      icon: "🐉",
    },
    {
      title: "Deep Character Progression",
      description: "Customize your warrior with hundreds of skills, weapons, and armor sets. Forge your own legend.",
      icon: "⚡",
    },
    {
      title: "Realm vs Realm Warfare",
      description: "Join massive PvP battles where entire factions clash for dominance and glory.",
      icon: "⚔️",
    },
    {
      title: "Dynamic Weather System",
      description: "Battle through storms, fog, and fire. Weather affects combat and strategy in real-time.",
      icon: "🌩️",
    },
    {
      title: "Guild Strongholds",
      description: "Build and defend your guild's fortress. Upgrade defenses and rally your allies.",
      icon: "🛡️",
    },
  ];

  return (
    <section id="gameplay" ref={ref} className="relative py-32 bg-gradient-smoke">
      <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1534423861386-85a16f5d13fd?w=1920&q=80')] bg-cover bg-center opacity-5" />
      
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-20"
        >
          <p className="text-amber-500 text-sm tracking-[0.3em] mb-4 font-semibold">
            MASTER THE ART OF WAR
          </p>
          <h2 className="text-5xl md:text-6xl font-black text-glow text-white mb-6">
            GAMEPLAY
          </h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            Experience next-generation combat and strategic warfare
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, index) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="bg-black/40 border border-border/30 p-6 rounded-sm hover:bg-black/60 hover:border-red-600/50 transition-all duration-300 group"
            >
              <div className="text-4xl mb-4 group-hover:scale-110 transition-transform duration-300">
                {feature.icon}
              </div>
              <h3 className="text-xl font-bold text-white mb-3">
                {feature.title}
              </h3>
              <p className="text-gray-400 text-sm leading-relaxed">
                {feature.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
