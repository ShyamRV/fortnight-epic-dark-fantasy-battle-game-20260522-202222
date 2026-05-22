"use client";

import { motion } from "framer-motion";

const stats = [
  { value: "50M+", label: "Players Worldwide" },
  { value: "1M+", label: "Daily Active" },
  { value: "500K+", label: "Guild Members" },
  { value: "100+", label: "Tournaments Monthly" },
];

export default function Community() {
  return (
    <section id="community" className="relative py-32 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-black via-red-950/20 to-black" />
      
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <p className="text-orange-400 font-bold uppercase tracking-[0.2em] mb-4 text-glow-gold">
            Join the Legion
          </p>
          <h2 className="text-5xl md:text-7xl font-black text-white mb-6 text-glow">
            Community
          </h2>
          <p className="text-xl text-gray-400 max-w-3xl mx-auto">
            Millions of warriors await. Form alliances, conquer territories, and write your legend
            together.
          </p>
        </motion.div>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-16">
          {stats.map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="text-center"
            >
              <p className="text-4xl md:text-5xl font-black text-white text-glow mb-2">
                {stat.value}
              </p>
              <p className="text-gray-400 uppercase tracking-wider text-sm">{stat.label}</p>
            </motion.div>
          ))}
        </div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center"
        >
          <div className="inline-flex flex-col sm:flex-row gap-4">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-10 py-4 bg-gradient-to-r from-red-600 to-orange-500 text-white font-black text-lg uppercase tracking-wider rounded-lg box-glow pulse-glow"
            >
              Join Discord
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-10 py-4 border-2 border-red-600 text-white font-bold text-lg uppercase tracking-wider rounded-lg hover:bg-red-600/20 transition-all"
            >
              Follow on Twitter
            </motion.button>
          </div>
        </motion.div>

        {/* Newsletter */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="mt-16 max-w-xl mx-auto"
        >
          <div className="p-8 bg-gradient-to-br from-gray-900/80 to-black/80 rounded-2xl border border-red-900/50 box-glow">
            <h3 className="text-2xl font-black text-white mb-2 text-glow-gold">
              Get Battle Updates
            </h3>
            <p className="text-gray-400 mb-6">
              Subscribe for exclusive news, beta access, and legendary rewards.
            </p>
            <div className="flex gap-2">
              <input
                type="email"
                placeholder="Enter your email"
                className="flex-1 px-4 py-3 bg-black/50 border border-red-900/50 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-orange-500 transition-colors"
              />
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-6 py-3 bg-gradient-to-r from-red-600 to-orange-500 text-white font-bold uppercase tracking-wider rounded-lg box-glow"
              >
                Subscribe
              </motion.button>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
