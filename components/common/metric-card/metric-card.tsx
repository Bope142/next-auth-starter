"use client";

import { LucideIcon } from "lucide-react";
import { motion } from "framer-motion";
import { ReactNode } from "react";
import { Skeleton } from "@heroui/react";

export interface MetricCardProps {
  /** Icône à afficher dans le carré coloré */
  icon?: LucideIcon;
  /** Couleur de l'icône (orange, green, blue, purple, red, yellow, etc.) */
  iconColor?:
    | "orange"
    | "green"
    | "blue"
    | "purple"
    | "red"
    | "yellow"
    | "pink"
    | "indigo"
    | "teal";
  /** Valeur principale à afficher */
  value?: string | number;
  /** Label descriptif */
  label?: string;
  /** Texte du lien d'action (optionnel) */
  actionText?: string;
  /** Callback pour le clic sur l'action */
  onActionClick?: () => void;
  /** Icône personnalisée pour l'action (par défaut ArrowRight) */
  actionIcon?: LucideIcon;
  /** Bouton d'action personnalisé en haut à droite */
  topActionButton?: ReactNode;
  /** Délai d'animation */
  animationDelay?: number;
  /** Classe CSS personnalisée */
  className?: string;
  /** Variante du style de l'icône */
  iconVariant?: "solid" | "gradient" | "outline";
  /** Variation en pourcentage (optionnel) */
  variation?: number;
  /** Période de la variation (optionnel) */
  variationPeriod?: string;

  isLoading?: boolean;
}

const colorClasses = {
  orange: {
    solid: "bg-orange-500",
    gradient:
      "bg-gradient-to-br from-orange-400 to-orange-600 shadow-orange-200/50",
    outline: "bg-orange-50 border-2 border-orange-200",
  },
  green: {
    solid: "bg-green-500",
    gradient:
      "bg-gradient-to-br from-green-400 to-green-600 shadow-green-200/50",
    outline: "bg-green-50 border-2 border-green-200",
  },
  blue: {
    solid: "bg-blue-500",
    gradient: "bg-gradient-to-br from-blue-400 to-blue-600 shadow-blue-200/50",
    outline: "bg-blue-50 border-2 border-blue-200",
  },
  purple: {
    solid: "bg-purple-500",
    gradient:
      "bg-gradient-to-br from-purple-400 to-purple-600 shadow-purple-200/50",
    outline: "bg-purple-50 border-2 border-purple-200",
  },
  red: {
    solid: "bg-red-500",
    gradient: "bg-gradient-to-br from-red-400 to-red-600 shadow-red-200/50",
    outline: "bg-red-50 border-2 border-red-200",
  },
  yellow: {
    solid: "bg-yellow-500",
    gradient:
      "bg-gradient-to-br from-yellow-400 to-yellow-600 shadow-yellow-200/50",
    outline: "bg-yellow-50 border-2 border-yellow-200",
  },
  pink: {
    solid: "bg-pink-500",
    gradient: "bg-gradient-to-br from-pink-400 to-pink-600 shadow-pink-200/50",
    outline: "bg-pink-50 border-2 border-pink-200",
  },
  indigo: {
    solid: "bg-indigo-500",
    gradient:
      "bg-gradient-to-br from-indigo-400 to-indigo-600 shadow-indigo-200/50",
    outline: "bg-indigo-50 border-2 border-indigo-200",
  },
  teal: {
    solid: "bg-teal-500",
    gradient: "bg-gradient-to-br from-teal-400 to-teal-600 shadow-teal-200/50",
    outline: "bg-teal-50 border-2 border-teal-200",
  },
};

const iconTextColors = {
  orange: "text-orange-600",
  green: "text-green-600",
  blue: "text-blue-600",
  purple: "text-purple-600",
  red: "text-red-600",
  yellow: "text-yellow-600",
  pink: "text-pink-600",
  indigo: "text-indigo-600",
  teal: "text-teal-600",
};

export default function MetricCard({
  icon: Icon,
  iconColor = "blue",
  value,
  label,
  actionText,
  topActionButton,
  animationDelay = 0,
  className = "",
  iconVariant = "gradient",
  variation,
  isLoading = false,
}: MetricCardProps) {
  if (isLoading) {
    return (
      <Skeleton className="bg-white rounded-3xl p-6 animate-pulse w-full h-[150px]"></Skeleton>
    );
  }

  const colorClass = colorClasses[iconColor][iconVariant];
  const textColor = iconTextColors[iconColor];

  const isGradient = iconVariant === "gradient";
  const isOutline = iconVariant === "outline";

  // Calcul de la variation
  const isPositive = variation !== undefined && variation > 0;
  const isNegative = variation !== undefined && variation < 0;
  const variationText =
    variation !== undefined
      ? `${variation > 0 ? "+" : ""}${variation.toFixed(1)}%`
      : "";

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.4, delay: animationDelay }}
      className={`bg-white rounded-3xl p-6   transition-shadow ${
        actionText || topActionButton ? "cursor-pointer" : ""
      } ${className}`}
    >
      {/* Header with Icon and Top Action */}
      <div className="flex items-center justify-between mb-4">
        <div
          className={`w-12 h-12 ${colorClass} rounded-lg flex items-center justify-center ${
            isGradient ? "shadow-lg backdrop-blur-sm" : ""
          }`}
        >
          {Icon && (
            <Icon
              className={`w-6 h-6 ${isOutline ? textColor : "text-white"} ${
                isGradient ? "drop-shadow-sm" : ""
              }`}
            />
          )}
        </div>
        {topActionButton}
      </div>

      {/* Value and Variation */}
      <div className="flex items-center justify-between mb-2">
        <div className="text-2xl font-bold text-gray-900">{value}</div>
      </div>

      {/* Label */}
      <div className="flex items-center gap-5">
        <div className="text-sm text-gray-600">{label}</div>
        {variation !== undefined && (
          <div
            className={`px-2 py-1 rounded-full text-xs font-medium ${
              isPositive
                ? "bg-green-100 text-green-700"
                : isNegative
                ? "bg-red-100 text-red-700"
                : "bg-gray-100 text-gray-700"
            }`}
          >
            {variationText}
          </div>
        )}
      </div>
    </motion.div>
  );
}
