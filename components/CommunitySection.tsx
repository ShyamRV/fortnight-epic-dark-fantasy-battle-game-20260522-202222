"use client";

import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";

export default function CommunitySection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const stats = [
    { value: "5M+", label: "Players" },
    { value: "150K+", label: "Guilds" },
    { value: "50+", label: "Servers" },
    { value: "24/7", label: "Events" },
  ];

  return (
    <section id="community" ref={ref} className="relative py-32 bg-gradient-smoke">
      <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1511512578047-dfb367046420?w=1920&q=80')] bg-cover bg-center opacity-5" />
      
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <p className="text-amber-500 text-sm tracking-[0.3em] mb-4 font-semibold">
            JOIN THE BATTLE
          </p>
          <h2 className="text-5xl md:text-6xl font-black text-glow text-white mb-6">
            COMMUNITY
          </h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            Become part of the greatest gaming community in history
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-16"
        >
          {stats.map((stat, index) => (
            <div key={stat.label} className="text-center">
              <p className="text-4xl md:text-5xl font-black text-white text-glow-gold mb-2">
                {stat.value}
              </p>
              <p className="text-gray-500 text-sm uppercase tracking-wider">
                {stat.label}
              </p>
            </div>
          ))}
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="max-w-3xl mx-auto"
        >
          <div className="bg-black/50 border border-border/30 p-8 rounded-sm">
            <h3 className="text-2xl font-bold text-white mb-6 text-center">
              Stay Connected
            </h3>
            
            <div className="grid md:grid-cols-2 gap-4 mb-8">
              {[
                { name: "Discord", icon: "💬", members: "2M+" },
                { name: "Twitter", icon: "🐦", members: "1.5M+" },
                { name: "YouTube", icon: "📺", members: "800K+" },
                { name: "Reddit", icon: "🔴", members: "500K+" },
              ].map((social) => (
                <button
                  key={social.name}
                  className="flex items-center gap-4 p-4 bg-black/40 border border-border/30 rounded-sm hover:border-red-600/50 transition-all duration-300 group"
                >
                  <span className="text-2xl group-hover:scale-110 transition-transform duration-300">
                    {social.icon}
                  </span>
                  <div className="text-left">
                    <p className="text-white font-semibold">{social.name}</p>
                    <p className="text-gray-500 text-sm">{social.members} members</p>
                  </div>
                </button>
              ))}
            </div>

            <div className="flex flex-col sm:flex-row gap-4">
              <input
                type="email"
                placeholder="Enter your email"
                className="flex-1 bg-black/40 border border-border/30 px-6 py-4 rounded-sm text-white placeholder-gray-500 focus:outline-none focus:border-red-600 transition-colors duration-300"
              />
              <button className="bg-gradient-to-r from-red-700 to-red-600 hover:from-red-600 hover:to-red-500 text-white px-8 py-4 rounded-sm font-bold tracking-wider transition-all duration-300 box-glow whitespace-nowrap">
                SUBSCRIBE
              </button>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
