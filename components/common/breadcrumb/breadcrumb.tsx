"use client";

import React from "react";
import { Button } from "@heroui/react";
import { ChevronLeft, Home, ChevronRight } from "lucide-react";
import { motion } from "framer-motion";
import { useRouter } from "next/navigation";

export interface BreadcrumbItem {
  label: string;
  href?: string;
  isCurrentPage?: boolean;
}

interface BreadcrumbProps {
  items: BreadcrumbItem[];
  currentPageTitle: string;
  onBack?: () => void;
  backLabel?: string;
  showBackButton?: boolean;
  className?: string;
}

export default function Breadcrumb({
  items,
  currentPageTitle,
  onBack,
  backLabel = "Retour",
  showBackButton = true,
  className = "",
}: BreadcrumbProps) {
  const router = useRouter();

  const handleBack = () => {
    if (onBack) {
      onBack();
    } else {
      router.back();
    }
  };

  const handleBreadcrumbClick = (href?: string) => {
    if (href) {
      router.push(href);
    }
  };

  return (
    <div className={`w-full space-y-3 sm:space-y-4 ${className}`}>
      {/* Header Section with Back Button and Current Page */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3 }}
        className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between"
      >
        {/* Back Button Section */}
        <div className="flex items-center gap-2 sm:gap-3">
          {showBackButton && (
            <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
              <Button
                variant="light"
                size="sm"
                startContent={<ChevronLeft className="h-4 w-4" />}
                onPress={handleBack}
                className="text-foreground-600 hover:text-foreground-800"
              >
                <span className="hidden sm:inline">{backLabel}</span>
                <span className="sm:hidden">Retour</span>
              </Button>
            </motion.div>
          )}
        </div>

        {/* Current Page Title */}
        <motion.h1
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.3, delay: 0.1 }}
          className="text-xl font-bold text-foreground-900 sm:text-2xl lg:text-3xl break-words leading-tight"
        >
          {currentPageTitle}
        </motion.h1>
      </motion.div>

      {/* Breadcrumb Trail */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3, delay: 0.2 }}
        className="border-t border-divider pt-3 sm:pt-4"
      >
        {/* Mobile: Collapsed breadcrumb */}
        <div className="sm:hidden">
          <div className="flex items-center gap-2 text-sm text-foreground-600">
            <Home className="h-3 w-3" />
            <span className="text-xs">...</span>
            <span className="text-primary font-medium truncate">
              {items[items.length - 1]?.label || "Page actuelle"}
            </span>
          </div>
        </div>

        {/* Desktop: Full breadcrumb trail */}
        <nav className="hidden sm:flex items-center flex-wrap gap-1 sm:gap-2 text-sm">
          {/* Home item */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.2 }}
            className="flex items-center"
          >
            <Button
              variant="light"
              size="sm"
              startContent={
                <motion.div
                  whileHover={{ scale: 1.1 }}
                  transition={{ duration: 0.2 }}
                >
                  <Home className="h-3 w-3" />
                </motion.div>
              }
              onPress={() => handleBreadcrumbClick("/")}
              className="h-6 px-2 text-foreground-600 hover:text-primary transition-colors"
            >
              <span className="hidden lg:inline">Accueil</span>
              <span className="lg:hidden">Acc</span>
            </Button>
          </motion.div>

          {/* Dynamic breadcrumb items */}
          {items.map((item, index) => (
            <React.Fragment key={index}>
              {/* Separator */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.2, delay: 0.1 + index * 0.05 }}
                className="flex items-center text-foreground-400"
              >
                <ChevronRight className="h-3 w-3" />
              </motion.div>

              {/* Breadcrumb item */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.2, delay: 0.15 + index * 0.05 }}
                className="flex-shrink-0"
              >
                {item.href && !item.isCurrentPage ? (
                  <Button
                    variant="light"
                    size="sm"
                    onPress={() => handleBreadcrumbClick(item.href)}
                    className="h-6 px-2 text-foreground-600 hover:text-primary transition-colors max-w-[120px] lg:max-w-[150px]"
                  >
                    <span className="truncate">
                      {item.label.length > 15
                        ? `${item.label.substring(0, 15)}...`
                        : item.label}
                    </span>
                  </Button>
                ) : (
                  <span
                    className={`px-2 py-1 rounded text-xs sm:text-sm ${
                      item.isCurrentPage
                        ? "text-primary font-medium bg-primary-50"
                        : "text-foreground-600"
                    } max-w-[120px] lg:max-w-[150px] truncate block`}
                  >
                    {item.label.length > 15
                      ? `${item.label.substring(0, 15)}...`
                      : item.label}
                  </span>
                )}
              </motion.div>
            </React.Fragment>
          ))}
        </nav>
      </motion.div>
    </div>
  );
}
