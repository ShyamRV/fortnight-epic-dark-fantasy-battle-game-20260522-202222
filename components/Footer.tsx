"use client";

import { motion } from "framer-motion";

export default function Footer() {
  return (
    <footer className="relative py-16 bg-black border-t border-border/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-4 gap-12 mb-12">
          <div className="md:col-span-2">
            <motion.h3
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              className="text-3xl font-black text-glow-gold text-amber-400 mb-4"
            >
              FORTNIGHT
            </motion.h3>
            <p className="text-gray-500 leading-relaxed max-w-md">
              The ultimate dark fantasy battle experience. Join millions of players 
              in the war for the realms.
            </p>
          </div>

          <div>
            <h4 className="text-white font-bold mb-4">Game</h4>
            <ul className="space-y-2">
              {["Download", "Patch Notes", "Leaderboards", "Esports"].map((item) => (
                <li key={item}>
                  <a href="#" className="text-gray-500 hover:text-red-500 transition-colors duration-300">
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-white font-bold mb-4">Support</h4>
            <ul className="space-y-2">
              {["Help Center", "Community", "Bug Report", "Contact"].map((item) => (
                <li key={item}>
                  <a href="#" className="text-gray-500 hover:text-red-500 transition-colors duration-300">
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="border-t border-border/30 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-gray-600 text-sm">
            © 2024 FORTNIGHT. All rights reserved.
          </p>
          <div className="flex gap-6">
            {["Privacy", "Terms", "Cookies"].map((item) => (
              <a
                key={item}
                href="#"
                className="text-gray-600 hover:text-red-500 text-sm transition-colors duration-300"
              >
                {item}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
