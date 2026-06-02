"use client";
import { Code2, Cloud, Laptop, FileCode } from "lucide-react";
import { motion } from "framer-motion";

interface Course {
  id: string;
  title: string;
  progress: number;
  icon_name: string;
}

export default function CourseCard({ course }: { course: Course }) {
  const icons: Record<string, React.ElementType> = {
    Code2,
    Cloud,
    Laptop,
    FileCode,
  };

  const Icon = icons[course.icon_name] || Code2;

  return (
    <motion.article
      whileHover={{ scale: 1.02 }}
      transition={{
        type: "spring",
        stiffness: 300,
        damping: 20,
      }}
      className="bg-zinc-900 border border-zinc-800 rounded-2xl p-5 hover:border-cyan-500"
    >
      <Icon className="mb-4 h-8 w-8 text-cyan-400" />

      <h3 className="font-semibold mb-4">
        {course.title}
      </h3>

      <div className="w-full bg-zinc-800 rounded-full h-3 overflow-hidden">
  <motion.div
    initial={{ width: 0 }}
    animate={{ width: `${course.progress}%` }}
    transition={{
      duration: 1.5,
      ease: "easeOut",
    }}
    className="bg-cyan-500 h-3 rounded-full"
  />
</div>

      <p className="mt-3 text-sm text-zinc-400">
        {course.progress}% Complete
      </p>
    </motion.article>
  );
}