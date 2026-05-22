"use client";

import { motion } from "framer-motion";
import Image from "next/image";

const features = [
  {
    icon: "⚔️",
    title: "Epic Combat",
    description: "Master devastating combos, parry lethal strikes, and unleash legendary abilities in visceral, skill-based combat.",
  },
  {
    icon: "🏰",
    title: "Siege Warfare",
    description: "Command massive armies, breach fortress walls, and conquer territories in large-scale kingdom battles.",
  },
  {
    icon: "🐉",
    title: "Dragon Mounts",
    description: "Tame and ride legendary dragons into battle. Rain fire upon your enemies from the skies.",
  },
  {
    icon: "🔮",
    title: "Ancient Magic",
    description: "Wield powerful spells drawn from the old gods. Control elements, summon creatures, and reshape reality.",
  },
  {
    icon: "🗡️",
    title: "Legendary Weapons",
    description: "Discover and forge god-tier weapons. Each carries the soul of an ancient hero.",
  },
  {
    icon: "🌍",
    title: "Open World",
    description: "Explore a vast, seamless world filled with hidden dungeons, secret quests, and untold treasures.",
  },
];

export default function Gameplay() {
  return (
    <section id="gameplay" className="relative py-32 overflow-hidden">
      <div className="absolute inset-0">
        <Image
          src="https://images.unsplash.com/photo-1534447677768-be436bb09401?w=1920&q=80"
          alt="Medieval battlefield"
          fill
          className="object-cover opacity-20"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black via-black/90 to-black" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <p className="text-orange-400 font-bold uppercase tracking-[0.2em] mb-4 text-glow-gold">
            Forge Your Legend
          </p>
          <h2 className="text-5xl md:text-7xl font-black text-white mb-6 text-glow">
            Gameplay Features
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              whileHover={{ scale: 1.05, y: -10 }}
              className="bg-gradient-to-br from-gray-900/80 to-black/80 backdrop-blur-sm rounded-2xl p-8 border border-red-900/50 box-glow hover:box-glow-gold transition-all duration-300"
            >
              <div className="text-5xl mb-4">{feature.icon}</div>
              <h3 className="text-2xl font-black text-white mb-3 text-glow-gold">
                {feature.title}
              </h3>
              <p className="text-gray-400 leading-relaxed">
                {feature.description}
              </p>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="mt-16 text-center"
        >
          <div className="inline-flex items-center gap-8 px-12 py-8 bg-gradient-to-r from-red-900/30 to-orange-900/30 rounded-2xl border border-red-600/30 box-glow">
            <div className="text-center">
              <p className="text-4xl font-black text-white text-glow">100+</p>
              <p className="text-gray-400 uppercase tracking-wider text-sm">Unique Abilities</p>
            </div>
            <div className="w-px h-16 bg-red-600/50" />
            <div className="text-center">
              <p className="text-4xl font-black text-white text-glow">50+</p>
              <p className="text-gray-400 uppercase tracking-wider text-sm">Dungeons</p>
            </div>
            <div className="w-px h-16 bg-red-600/50" />
            <div className="text-center">
              <p className="text-4xl font-black text-white text-glow">1000+</p>
              <p className="text-gray-400 uppercase tracking-wider text-sm">Weapons</p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
