"use client";

import { motion } from "framer-motion";
import Image from "next/image";

export default function Lore() {
  return (
    <section id="lore" className="relative py-32 overflow-hidden">
      <div className="absolute inset-0">
        <Image
          src="https://images.unsplash.com/photo-1461360370896-922624d12aa1?w=1920&q=80"
          alt="Ancient ruins in fog"
          fill
          className="object-cover opacity-30"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black via-black/80 to-black" />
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
            The Legend
          </p>
          <h2 className="text-5xl md:text-7xl font-black text-white mb-6 text-glow">
            Ancient Prophecy
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="space-y-6"
          >
            <p className="text-xl text-gray-300 leading-relaxed">
              Before the dawn of recorded history, when gods walked among mortals and dragons
              ruled the skies, the Great Sundering shattered the world. Kingdoms fell. Empires
              crumbled to dust. The ancient seals that held back darkness were broken.
            </p>
            <p className="text-xl text-gray-300 leading-relaxed">
              Now, a thousand years later, the seals weaken once more. The shadows stir. The
              ancient enemy awakens. Only the chosen warriors, bearing the blood of the old
              kings, can stand against the coming storm.
            </p>
            <p className="text-xl text-gray-300 leading-relaxed">
              You are the last hope. Your blade will decide the fate of all realms. Will you
              bring salvation... or damnation?
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="aspect-[4/5] rounded-2xl overflow-hidden box-glow">
              <Image
                src="https://images.unsplash.com/photo-1551269901-5c5e14c25df7?w=800&q=80"
                alt="Ancient warrior with sword"
                fill
                className="object-cover"
              />
            </div>
            <div className="absolute -bottom-6 -left-6 w-32 h-32 border-2 border-orange-500/50 rounded-lg" />
            <div className="absolute -top-6 -right-6 w-32 h-32 border-2 border-red-600/50 rounded-lg" />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
