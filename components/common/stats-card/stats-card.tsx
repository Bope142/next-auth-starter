"use client";

import { motion } from "framer-motion";
import type { LucideIcon } from "lucide-react";

interface StatsCardProps {
  title: string;
  value: string | number;
  subtitle: string;
  icon: LucideIcon;
  gradient: string;
  delay?: number;
}

export function StatsCard({
  title,
  value,
  subtitle,
  icon: Icon,
  gradient,
  delay = 0,
}: StatsCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20, scale: 0.9 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{
        duration: 0.5,
        delay,
        type: "spring",
        stiffness: 100,
      }}
      whileHover={{
        scale: 1.05,
        y: -5,
        transition: {
          type: "spring",
          stiffness: 400,
          damping: 10,
        },
      }}
      whileTap={{ scale: 0.95 }}
      className={`relative overflow-hidden rounded-2xl p-6 text-white cursor-pointer ${gradient} shadow-lg hover:shadow-xl transition-shadow duration-300`}
    >
      {/* Enhanced Background decoration with circles */}
      <div className="absolute inset-0 overflow-hidden">
        {/* Large background circle */}
        <div className="absolute -top-12 -right-12 w-32 h-32 rounded-full bg-white/10" />

        {/* Medium background circle */}
        <div className="absolute -top-6 -right-6 w-24 h-24 rounded-full bg-white/15" />

        {/* Small accent circle */}
        <div className="absolute top-4 right-4 w-16 h-16 rounded-full bg-white/8" />

        {/* Additional large circle for depth */}
        <div className="absolute -bottom-8 -right-16 w-40 h-40 rounded-full bg-white/5" />

        {/* Extra small circles for detail */}
        <div className="absolute top-8 right-12 w-8 h-8 rounded-full bg-white/12" />
        <div className="absolute bottom-6 right-8 w-12 h-12 rounded-full bg-white/6" />
      </div>

      {/* Icon */}
      <div className="flex items-center gap-2">
        <motion.div
          initial={{ rotate: -10, opacity: 0 }}
          animate={{ rotate: 0, opacity: 1 }}
          transition={{ delay: delay + 0.2, duration: 0.3 }}
          className="mb-4 p-2 rounded-xl bg-white/10"
        >
          <Icon size={24} className="text-white/90" />
        </motion.div>

        {/* Title */}
        <motion.h3
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: delay + 0.3, duration: 0.3 }}
          className="text-sm font-medium text-white/80 mb-2"
        >
          {title}
        </motion.h3>
      </div>

      {/* Value */}
      <motion.div
        initial={{ opacity: 0, scale: 0.5 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{
          delay: delay + 0.4,
          duration: 0.4,
          type: "spring",
          stiffness: 200,
        }}
        className="text-4xl font-bold text-white mb-1"
      >
        {value}
      </motion.div>

      {/* Subtitle */}
      <motion.p
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: delay + 0.5, duration: 0.3 }}
        className="text-sm text-white/70"
      >
        {subtitle}
      </motion.p>

      {/* Hover effect overlay */}
      <motion.div
        className="absolute inset-0 bg-white/10 opacity-0"
        whileHover={{ opacity: 1 }}
        transition={{ duration: 0.2 }}
      />
    </motion.div>
  );
}
