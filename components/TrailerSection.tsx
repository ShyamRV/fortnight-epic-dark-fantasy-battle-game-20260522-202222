"use client";

import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";

export default function TrailerSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="trailer" ref={ref} className="relative py-32 bg-gradient-smoke">
      <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1478760329108-5c3ed9d495a0?w=1920&q=80')] bg-cover bg-center opacity-10" />
      
      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <p className="text-amber-500 text-sm tracking-[0.3em] mb-4 font-semibold">
            WITNESS THE WAR
          </p>
          <h2 className="text-5xl md:text-6xl font-black text-glow text-white mb-6">
            OFFICIAL TRAILER
          </h2>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={isInView ? { opacity: 1, scale: 1 } : {}}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="relative aspect-video bg-black border-2 border-border/30 rounded-sm overflow-hidden group"
        >
          <div className="absolute inset-0 bg-gradient-to-br from-red-900/30 to-black flex items-center justify-center">
            <div className="text-center">
              <motion.button
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
                className="w-24 h-24 bg-red-700 rounded-full flex items-center justify-center mb-6 mx-auto box-glow group-hover:bg-red-600 transition-colors duration-300"
              >
                <svg className="w-10 h-10 text-white ml-1" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M8 5v14l11-7z" />
                </svg>
              </motion.button>
              <p className="text-gray-400 text-sm tracking-wider">
                CLICK TO PLAY
              </p>
            </div>
          </div>
          
          <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-red-600 via-amber-500 to-red-600" />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="mt-12 grid grid-cols-3 gap-8 text-center"
        >
          <div>
            <p className="text-4xl font-black text-white text-glow-gold mb-2">4K</p>
            <p className="text-gray-500 text-sm">Resolution</p>
          </div>
          <div>
            <p className="text-4xl font-black text-white text-glow-gold mb-2">3:42</p>
            <p className="text-gray-500 text-sm">Duration</p>
          </div>
          <div>
            <p className="text-4xl font-black text-white text-glow-gold mb-2">50M+</p>
            <p className="text-gray-500 text-sm">Views</p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
