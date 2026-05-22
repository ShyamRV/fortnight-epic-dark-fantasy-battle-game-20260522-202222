"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { useState } from "react";

const characters = [
  {
    name: "Kael the Unbroken",
    role: "Warlord",
    description: "Once a general of the Iron Legion, now a wandering blade seeking redemption.",
    stats: { strength: 95, agility: 70, magic: 40 },
    image: "https://images.unsplash.com/photo-1560252829-804f1aedf1be?w=600&q=80",
  },
  {
    name: "Seraphina of the Void",
    role: "Sorceress",
    description: "Born from the shadows between worlds, she commands powers beyond mortal comprehension.",
    stats: { strength: 30, agility: 60, magic: 98 },
    image: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=600&q=80",
  },
  {
    name: "Thorn Ironheart",
    role: "Berserker",
    description: "A dwarf of unmatched fury, his axe has felled dragons and demons alike.",
    stats: { strength: 90, agility: 50, magic: 20 },
    image: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=600&q=80",
  },
  {
    name: "Lyra Moonshadow",
    role: "Assassin",
    description: "Silent as death, swift as lightning. No target has ever escaped her blade.",
    stats: { strength: 55, agility: 95, magic: 60 },
    image: "https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?w=600&q=80",
  },
];

export default function Characters() {
  const [selectedChar, setSelectedChar] = useState(0);

  return (
    <section id="characters" className="relative py-32 bg-gradient-to-b from-black via-slate-950/50 to-black">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <p className="text-orange-400 font-bold uppercase tracking-[0.2em] mb-4 text-glow-gold">
            Legendary Heroes
          </p>
          <h2 className="text-5xl md:text-7xl font-black text-white mb-6 text-glow">
            Choose Your Champion
          </h2>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Character Display */}
          <motion.div
            key={selectedChar}
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
            className="relative"
          >
            <div className="aspect-[3/4] rounded-2xl overflow-hidden box-glow-gold">
              <Image
                src={characters[selectedChar].image}
                alt={characters[selectedChar].name}
                fill
                className="object-cover"
              />
            </div>
            <div className="absolute -bottom-4 -right-4 w-24 h-24 bg-gradient-to-br from-red-600 to-orange-500 rounded-xl flex items-center justify-center box-glow">
              <span className="text-4xl">{characters[selectedChar].role === "Warlord" ? "⚔️" : characters[selectedChar].role === "Sorceress" ? "🔮" : characters[selectedChar].role === "Berserker" ? "🪓" : "🗡️"}</span>
            </div>
          </motion.div>

          {/* Character Info */}
          <div className="space-y-8">
            <motion.div
              key={selectedChar}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
              <p className="text-orange-400 font-bold uppercase tracking-wider mb-2">
                {characters[selectedChar].role}
              </p>
              <h3 className="text-4xl md:text-5xl font-black text-white mb-4 text-glow">
                {characters[selectedChar].name}
              </h3>
              <p className="text-xl text-gray-300 leading-relaxed">
                {characters[selectedChar].description}
              </p>
            </motion.div>

            {/* Stats */}
            <div className="space-y-4">
              {Object.entries(characters[selectedChar].stats).map(([stat, value]) => (
                <div key={stat}>
                  <div className="flex justify-between mb-2">
                    <span className="text-white font-semibold uppercase tracking-wider">{stat}</span>
                    <span className="text-orange-400 font-bold">{value}</span>
                  </div>
                  <div className="h-3 bg-gray-800 rounded-full overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: `${value}%` }}
                      transition={{ duration: 1, delay: 0.2 }}
                      className="h-full bg-gradient-to-r from-red-600 to-orange-500"
                    />
                  </div>
                </div>
              ))}
            </div>

            {/* Character Selector */}
            <div className="flex gap-4 pt-4">
              {characters.map((char, index) => (
                <motion.button
                  key={char.name}
                  onClick={() => setSelectedChar(index)}
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.95 }}
                  className={`w-16 h-16 rounded-lg overflow-hidden border-2 transition-all ${
                    selectedChar === index ? "border-orange-500 box-glow-gold" : "border-gray-700"
                  }`}
                >
                  <Image
                    src={char.image}
                    alt={char.name}
                    fill
                    className="object-cover"
                  />
                </motion.button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
