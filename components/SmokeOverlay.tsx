'use client';

import { motion } from 'framer-motion';

export default function SmokeOverlay() {
  return (
    <div className="fixed inset-0 pointer-events-none z-5 overflow-hidden">
      <motion.div
        className="absolute inset-0 smoke-overlay"
        animate={{
          opacity: [0.02, 0.05, 0.02],
        }}
        transition={{
          duration: 8,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
      />
      <motion.div
        className="absolute top-0 left-0 w-full h-1/3 bg-gradient-to-b from-black/40 to-transparent"
        animate={{
          opacity: [0.3, 0.5, 0.3],
        }}
        transition={{
          duration: 6,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
      />
      <motion.div
        className="absolute bottom-0 left-0 w-full h-1/3 bg-gradient-to-t from-black/60 to-transparent"
        animate={{
          opacity: [0.4, 0.6, 0.4],
        }}
        transition={{
          duration: 7,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
      />
    </div>
  );
}
