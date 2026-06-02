"use client";

import { motion } from "framer-motion";

export default function ActivityTile() {
  return (
    <motion.section
      initial={{ opacity: 0, y: 40 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{
        duration: 0.8,
      }}
      whileHover={{
        scale: 1.02,
      }}
      className="bg-zinc-900 border border-zinc-800 rounded-2xl p-6"
    >
      <h2 className="text-xl font-semibold mb-4">
        Activity
      </h2>

      <div className="grid grid-cols-7 gap-2">
        {Array.from({ length: 28 }).map((_, index) => (
          <div
            key={index}
            className="h-4 w-4 rounded bg-cyan-500/60"
          />
        ))}
      </div>
    </motion.section>
  );
}