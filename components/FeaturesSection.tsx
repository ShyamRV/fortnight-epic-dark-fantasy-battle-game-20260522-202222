"use client";

import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";

export default function FeaturesSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const features = [
    {
      icon: "⚔️",
      title: "Epic Combat System",
      description: "Master a deep, tactical combat system with over 500 unique weapons, combos, and finishing moves. Every battle tells a story.",
    },
    {
      icon: "🏰",
      title: "Massive Siege Warfare",
      description: "Lead armies of thousands in real-time siege battles. Destroy walls, breach gates, and conquer mighty fortresses.",
    },
    {
      icon: "🐉",
      title: "Tame Mythical Beasts",
      description: "Hunt, capture, and ride legendary creatures. Dragons, griffins, and more await your command.",
    },
    {
      icon: "🌍",
      title: "Living Open World",
      description: "Explore a seamless world spanning 400 square kilometers. Dynamic weather, day/night cycles, and emergent AI.",
    },
    {
      icon: "👥",
      title: "Kingdom Management",
      description: "Build and rule your own kingdom. Manage resources, forge alliances, and wage war on your enemies.",
    },
    {
      icon: "✨",
      title: "Deep Magic System",
      description: "Wield over 200 spells across 12 schools of magic. Combine them to create devastating custom abilities.",
    },
  ];

  return (
    <section id="features" ref={ref} className="py-24 relative bg-grid-pattern">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <p className="text-orange-400 font-semibold tracking-[0.2em] mb-4 text-sm">
            GAMEPLAY EXPERIENCE
          </p>
          <h2 className="text-4xl md:text-6xl font-black text-glow mb-4">
            Core Features
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            A new standard for open-world RPGs
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, i) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: i * 0.1 }}
              className="group bg-muted/30 border border-border/50 rounded-xl p-6 hover:border-red-600/50 hover:bg-red-950/10 transition-all duration-500"
            >
              <div className="text-5xl mb-4 group-hover:scale-110 transition-transform duration-300">
                {feature.icon}
              </div>
              <h3 className="text-xl font-bold mb-3 text-glow-gold">{feature.title}</h3>
              <p className="text-muted-foreground leading-relaxed">{feature.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
