"use client";

import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";

export default function CharactersSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const characters = [
    {
      name: "Kael the Unbroken",
      role: "Paladin of Light",
      faction: "Iron Legion",
      description: "A legendary warrior who has never fallen in battle. His blade strikes with divine fury.",
      quote: "I am the shield that never breaks.",
    },
    {
      name: "Nyxa Shadowweaver",
      role: "Assassin Master",
      faction: "Shadow Covenant",
      description: "Born in darkness, she moves unseen. Her daggers have claimed a thousand souls.",
      quote: "The shadows are my only friend.",
    },
    {
      name: "Ignis Flameheart",
      role: "Phoenix Knight",
      faction: "Flameborn",
      description: "Wielder of eternal flames. He rises from ashes stronger each time he falls.",
      quote: "Fire purifies all.",
    },
    {
      name: "Thalor Stormcaller",
      role: "Sky Commander",
      faction: "Storm Guard",
      description: "Master of winds and lightning. His commands echo across the battlefield.",
      quote: "The storm answers only to me.",
    },
  ];

  return (
    <section ref={ref} className="relative py-32 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-black via-zinc-950 to-black" />
      <div className="absolute inset-0 opacity-20 bg-[url('https://images.unsplash.com/photo-1518709268805-4e9042af9f23?w=1920')] bg-cover bg-center" />
      
      <div className="relative max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-20"
        >
          <h2 className="text-6xl md:text-7xl font-black text-white mb-6 text-glow-gold">
            LEGENDS AWAKEN
          </h2>
          <p className="text-xl text-gray-400 max-w-3xl mx-auto">
            Choose your champion. Each hero carries the weight of destiny and the power to reshape the world.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8">
          {characters.map((character, index) => (
            <motion.div
              key={character.name}
              initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.6, delay: index * 0.15 }}
              className="group relative bg-gradient-to-br from-zinc-900/90 to-black/90 border border-zinc-800 hover:border-amber-600/50 transition-all duration-500 overflow-hidden"
            >
              <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-60" />
              <div className="absolute top-0 right-0 w-32 h-32 bg-amber-600/10 rounded-full blur-3xl group-hover:bg-amber-600/20 transition-all duration-500" />
              
              <div className="relative p-8">
                <div className="w-full h-48 bg-gradient-to-br from-zinc-800 to-zinc-900 mb-6 flex items-center justify-center border border-zinc-700/50 group-hover:border-amber-600/30 transition-all duration-500">
                  <div className="text-6xl">⚔️</div>
                </div>
                
                <div className="relative">
                  <div className="flex items-start justify-between mb-4">
                    <div>
                      <h3 className="text-2xl font-black text-white mb-1 text-glow-gold">
                        {character.name}
                      </h3>
                      <p className="text-amber-500 text-sm tracking-wider">
                        {character.role}
                      </p>
                    </div>
                    <span className="text-xs px-3 py-1 bg-red-900/50 border border-red-600/30 text-red-400 rounded-sm">
                      {character.faction}
                    </span>
                  </div>
                  
                  <p className="text-gray-400 mb-6 leading-relaxed">
                    {character.description}
                  </p>
                  
                  <blockquote className="border-l-2 border-amber-600 pl-4">
                    <p className="text-gray-300 italic text-sm">
                      &ldquo;{character.quote}&rdquo;
                    </p>
                  </blockquote>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}