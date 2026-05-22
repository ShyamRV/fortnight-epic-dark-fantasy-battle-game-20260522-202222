"use client";

import { motion } from "framer-motion";
import Image from "next/image";

export default function Trailer() {
  return (
    <section id="trailer" className="relative py-32 overflow-hidden">
      <div className="absolute inset-0">
        <Image
          src="https://images.unsplash.com/photo-1478720568477-152d9b164e26?w=1920&q=80"
          alt="Cinematic battlefield"
          fill
          className="object-cover opacity-30"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black via-black/80 to-black" />
      </div>

      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-12"
        >
          <p className="text-orange-400 font-bold uppercase tracking-[0.2em] mb-4 text-glow-gold">
            Witness the War
          </p>
          <h2 className="text-5xl md:text-7xl font-black text-white mb-6 text-glow">
            Official Trailer
          </h2>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="relative aspect-video rounded-2xl overflow-hidden box-glow group cursor-pointer"
        >
          <Image
            src="https://images.unsplash.com/photo-1542751371-adc38448a05e?w=1280&q=80"
            alt="Trailer thumbnail"
            fill
            className="object-cover"
          />
          <div className="absolute inset-0 bg-black/40 group-hover:bg-black/20 transition-colors" />
          
          {/* Play Button */}
          <motion.div
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
            className="absolute inset-0 flex items-center justify-center"
          >
            <div className="w-24 h-24 bg-gradient-to-br from-red-600 to-orange-500 rounded-full flex items-center justify-center box-glow pulse-glow">
              <svg className="w-12 h-12 text-white ml-2" fill="currentColor" viewBox="0 0 24 24">
                <path d="M8 5v14l11-7z" />
              </svg>
            </div>
          </motion.div>

          {/* Video Info */}
          <div className="absolute bottom-0 left-0 right-0 p-6 bg-gradient-to-t from-black to-transparent">
            <p className="text-white font-bold text-lg">FORTNIGHT - Cinematic Reveal Trailer</p>
            <p className="text-gray-400">4:32 • 125M views</p>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="mt-12 flex flex-wrap justify-center gap-4"
        >
          {["4K", "HDR", "Dolby Atmos", "60 FPS"].map((badge) => (
            <span
              key={badge}
              className="px-4 py-2 bg-red-900/30 border border-red-600/50 rounded-full text-orange-400 font-semibold text-sm uppercase tracking-wider"
            >
              {badge}
            </span>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
