"use client";

import { motion } from "framer-motion";

export default function HeroTile() {
  return (
    <motion.section
      initial={{ opacity: 0, y: 100 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{
        duration: 1.5,
      }}
      className="bg-zinc-900 rounded-2xl p-6 border border-zinc-800"
    >
      <h1 className="text-3xl font-bold">
        Welcome Back 
      </h1>

      <p className="mt-3 text-zinc-400">
        Learning Streak: 12 Days 
      </p>
    </motion.section>
  );
}