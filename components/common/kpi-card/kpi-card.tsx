"use client";

import { motion } from "framer-motion";
import { type LucideIcon, TrendingUp, TrendingDown } from "lucide-react";
import { Card, CardBody } from "@heroui/react";

interface KPICardProps {
  title: string;
  value: string | number;
  icon: LucideIcon;
  iconColor: string;
  iconBgColor: string;
  trend?: {
    value: number;
    isPositive: boolean;
  };
  delay?: number;
}

export function KPICard({
  title,
  value,
  icon: Icon,
  iconColor,
  iconBgColor,
  trend,
  delay = 0,
}: KPICardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{
        duration: 0.5,
        delay,
        ease: [0.25, 0.46, 0.45, 0.94],
      }}
      whileHover={{
        y: -4,
        transition: { duration: 0.2 },
      }}
    >
      <Card
        className="relative overflow-hidden border-0  transition-shadow duration-300 h-full"
        shadow="none"
      >
        <CardBody className="p-6">
          <div className="flex items-start justify-between">
            <div className="space-y-3">
              <motion.div
                className="inline-flex items-center justify-center w-12 h-12 rounded-full"
                style={{ backgroundColor: iconBgColor }}
                whileHover={{ scale: 1.1 }}
                transition={{ type: "spring", stiffness: 400, damping: 17 }}
              >
                <Icon className="w-6 h-6" style={{ color: iconColor }} />
              </motion.div>

              <div className="space-y-1">
                <p className="text-sm font-medium text-muted-foreground line-clamp-1">
                  {title}
                </p>
                <motion.p
                  className="text-xl font-bold text-foreground"
                  initial={{ scale: 0.8 }}
                  animate={{ scale: 1 }}
                  transition={{
                    delay: delay + 0.2,
                    type: "spring",
                    stiffness: 200,
                    damping: 15,
                  }}
                >
                  {value}
                </motion.p>
              </div>
            </div>

            {trend && (
              <motion.div
                className={`flex items-center space-x-1 px-2 py-1 rounded-full text-xs font-medium ${
                  trend.isPositive
                    ? "bg-green-100 text-green-700"
                    : "bg-red-100 text-red-700"
                }`}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: delay + 0.3 }}
              >
                {trend.isPositive ? (
                  <TrendingUp className="w-3 h-3" />
                ) : (
                  <TrendingDown className="w-3 h-3" />
                )}
                <span>{Math.abs(trend.value)}%</span>
              </motion.div>
            )}
          </div>
        </CardBody>

        {/* Subtle background decoration */}
        <motion.div
          className="absolute -right-4 -bottom-4 w-16 h-16 rounded-full opacity-5"
          style={{ backgroundColor: iconColor }}
          animate={{
            scale: [1, 1.1, 1],
            rotate: [0, 180, 360],
          }}
          transition={{
            duration: 20,
            repeat: Number.POSITIVE_INFINITY,
            ease: "linear",
          }}
        />
      </Card>
    </motion.div>
  );
}
