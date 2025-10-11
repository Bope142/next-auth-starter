"use client";

import { motion } from "framer-motion";
import { TrendingUp, TrendingDown } from "lucide-react";
import type { LucideIcon } from "lucide-react";

interface CompactKpiCardProps {
  title: string;
  value: string | number;
  icon: LucideIcon;
  trend?: {
    value: number;
    isPositive: boolean;
  };
  delay?: number;
  className?: string;
  color?: "blue" | "purple" | "green" | "orange" | "red";
}

export function CompactKpiCard({
  title,
  value,
  icon: Icon,
  trend,
  delay = 0,
  className = "",
  color = "blue",
}: CompactKpiCardProps) {
  const formatTrend = (trendValue: number) => {
    const sign = trendValue > 0 ? "+" : "";
    return `${sign}${trendValue}%`;
  };

  const getColorClasses = (color: string) => {
    const colors = {
      blue: {
        bg: "bg-gradient-to-br from-blue-500 to-blue-600",
        iconBg: "bg-white/20",
        titleText: "text-white/80",
        valueText: "text-gray-900",
        trendBg: "bg-green-100",
        trendText: "text-green-700",
      },
      purple: {
        bg: "bg-gradient-to-br from-purple-500 to-purple-600",
        iconBg: "bg-white/20",
        titleText: "text-white/80",
        valueText: "text-gray-900",
        trendBg: "bg-green-100",
        trendText: "text-green-700",
      },
      green: {
        bg: "bg-gradient-to-br from-green-500 to-green-600",
        iconBg: "bg-white/20",
        titleText: "text-white/80",
        valueText: "text-gray-900",
        trendBg: "bg-green-100",
        trendText: "text-green-700",
      },
      orange: {
        bg: "bg-gradient-to-br from-orange-500 to-orange-600",
        iconBg: "bg-white/20",
        titleText: "text-white/80",
        valueText: "text-gray-900",
        trendBg: "bg-orange-100",
        trendText: "text-orange-700",
      },
      red: {
        bg: "bg-gradient-to-br from-red-500 to-red-600",
        iconBg: "bg-white/20",
        titleText: "text-white/80",
        valueText: "text-gray-900",
        trendBg: "bg-red-100",
        trendText: "text-red-700",
      },
    };
    return colors[color as keyof typeof colors] || colors.blue;
  };

  const colorClasses = getColorClasses(color);

  return (
    <motion.div
      initial={{ opacity: 0, y: 15, scale: 0.95 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{
        duration: 0.4,
        delay,
        type: "spring",
        stiffness: 120,
      }}
      whileHover={{
        scale: 1.02,
        transition: {
          type: "spring",
          stiffness: 400,
          damping: 10,
        },
      }}
      whileTap={{ scale: 0.98 }}
      className={`relative ${colorClasses.bg} rounded-xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 cursor-pointer ${className}`}
    >
      {/* Header */}
      <div className="flex items-center justify-between mb-3">
        <motion.div
          initial={{ rotate: -10, opacity: 0 }}
          animate={{ rotate: 0, opacity: 1 }}
          transition={{ delay: delay + 0.1, duration: 0.3 }}
          className={`p-3 ${colorClasses.iconBg} rounded-full backdrop-blur-sm`}
        >
          <Icon size={20} className="text-white" />
        </motion.div>

        {trend && (
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: delay + 0.3, duration: 0.3 }}
            className={`flex items-center gap-1 px-3 py-1 rounded-full text-xs font-medium ${colorClasses.trendBg} ${colorClasses.trendText}`}
          >
            {trend.isPositive ? (
              <TrendingUp size={12} />
            ) : (
              <TrendingDown size={12} />
            )}
            <span>{formatTrend(trend.value)}</span>
          </motion.div>
        )}
      </div>

      {/* Value */}
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{
          delay: delay + 0.2,
          duration: 0.4,
          type: "spring",
          stiffness: 200,
        }}
        className={`text-3xl font-bold ${colorClasses.valueText} mb-1`}
      >
        {typeof value === "number" ? value.toLocaleString() : value}
      </motion.div>

      {/* Title */}
      <motion.p
        initial={{ opacity: 0, y: 5 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: delay + 0.4, duration: 0.3 }}
        className={`text-sm ${colorClasses.titleText} font-medium`}
      >
        {title}
      </motion.p>
    </motion.div>
  );
}
