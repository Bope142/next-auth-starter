"use client";

import { Chip } from "@heroui/react";

import { motion } from "framer-motion";

import { useEffect } from "react";

import { useState } from "react";

import { useInView } from "framer-motion";
import { useRef } from "react";
import { TrendingDown } from "lucide-react";
import { Card, CardBody, CardHeader } from "@heroui/react";
import { counterVariants, kpiCardVariants } from "@/utils/animations";
import { TrendingUp } from "lucide-react";
import { KpiData } from "@/types/stats";

interface KpiCardProps {
  data: KpiData;
  delay?: number;
  icon?: React.ReactNode;
  iconColor?: string;
  borderColor?: string;
}

/**
 * KpiCard Component
 *
 * A card component that displays KPI (Key Performance Indicator) data with animations
 * and formatting for different value types (currency, percentage, etc.).
 *
 * @param {KpiData} data - The KPI data to display
 * @param {number} [delay=0] - Animation delay in milliseconds
 * @param {React.ReactNode} [icon] - Optional icon to display
 * @param {string} [iconColor="default"] - Color class for the icon
 */
export const KpiCard = ({
  data,
  delay = 0,
  icon,
  iconColor = "default",
}: KpiCardProps) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });
  const [displayValue, setDisplayValue] = useState(0);

  // Counter animation for numeric values
  useEffect(() => {
    if (isInView && typeof data.value === "string") {
      const numericValue = Number.parseFloat(
        data.value.replace(/[^\d.-]/g, "")
      );
      if (!isNaN(numericValue)) {
        let start = 0;
        const duration = 1500;
        const increment = numericValue / (duration / 16);

        const timer = setInterval(() => {
          start += increment;
          if (start >= numericValue) {
            setDisplayValue(numericValue);
            clearInterval(timer);
          } else {
            setDisplayValue(Math.floor(start));
          }
        }, 16);

        return () => clearInterval(timer);
      }
    }
  }, [isInView, data.value]);

  /**
   * Formats the display value based on the type of data
   * @param {number} value - The numeric value to format
   * @returns {string} Formatted value with appropriate symbols
   */
  const formatDisplayValue = (value: number) => {
    if (typeof data.value === "string" && data.value.includes("€")) {
      return `${value.toLocaleString("fr-FR")} €`;
    }
    if (typeof data.value === "string" && data.value.includes("%")) {
      return `${value.toFixed(1)}%`;
    }
    return value.toString();
  };

  return (
    <motion.div
      ref={ref}
      variants={kpiCardVariants}
      initial="hidden"
      animate={isInView ? "visible" : "hidden"}
      whileHover="hover"
      transition={{ delay: delay * 0.1 }}
      className="h-full"
    >
      <Card className={`h-full border-t-4 ${data.borderColor}`} shadow="none">
        <CardHeader className="pb-2">
          <motion.div
            className="text-lg font-semibold flex items-center gap-2"
            initial={{ opacity: 0, x: -20 }}
            animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -20 }}
            transition={{ delay: delay * 0.1 + 0.2 }}
          >
            {icon && (
              <span className={`${iconColor} p-2 rounded-full`}>{icon}</span>
            )}
            {data.title}
          </motion.div>
        </CardHeader>

        <CardBody>
          <motion.div
            variants={counterVariants}
            initial="hidden"
            animate={isInView ? "visible" : "hidden"}
            className="text-3xl font-bold mb-1"
          >
            {typeof data.value === "string" &&
            !isNaN(Number.parseFloat(data.value.replace(/[^\d.-]/g, "")))
              ? formatDisplayValue(displayValue)
              : data.value}
          </motion.div>

          <motion.div
            className="flex items-center mt-2 gap-2"
            initial={{ opacity: 0, y: 10 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 10 }}
            transition={{ delay: delay * 0.1 + 0.4 }}
          >
            {data.trend !== undefined && (
              <Chip
                variant="bordered"
                className={
                  data.trend >= 0
                    ? "bg-emerald-50 text-emerald-700 border-emerald-200 border-1"
                    : "bg-rose-50 text-rose-700 border-rose-200 border-1"
                }
              >
                <div className="flex items-center flex-none">
                  <div>
                    {data.trend >= 0 ? (
                      <TrendingUp className="h-3 w-3 mr-1" />
                    ) : (
                      <TrendingDown className="h-3 w-3 mr-1" />
                    )}
                  </div>
                  <div>{Math.abs(data.trend)}%</div>
                </div>
              </Chip>
            )}
            <span className="text-xs text-muted-foreground ml-0">
              {data.subtitle}
            </span>
          </motion.div>
        </CardBody>
      </Card>
    </motion.div>
  );
};
