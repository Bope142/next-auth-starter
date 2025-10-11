"use client";

import { useState, type ReactNode, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useStickyTabs } from "@/hooks/tabvs-sticky/use-sticky-tabs";
import { useSidebar } from "@/contexts/SidebarApp/SidebarContext";

interface Tab {
  id: string;
  label: string;
  icon?: ReactNode;
  content: ReactNode;
}

interface ResponsiveStickyTabsProps {
  tabs: Tab[];
  defaultTabId?: string;
  className?: string;
  tabClassName?: string;
  activeTabClassName?: string;
  inactiveTabClassName?: string;
  layoutId?: string;
  onTabChange?: (tabId: string) => void;
}

export function ResponsiveStickyTabs({
  tabs,
  defaultTabId,
  className = "",
  tabClassName = "",
  activeTabClassName = "",
  inactiveTabClassName = "",
  layoutId = "activeTab",
  onTabChange,
}: ResponsiveStickyTabsProps) {
  // Initialize activeTab from URL fragment or default
  const getInitialTab = () => {
    if (typeof window !== "undefined") {
      const fragment = window.location.hash.slice(1); // Remove the # symbol
      const validTab = tabs.find((tab) => tab.id === fragment);
      return validTab ? fragment : defaultTabId || tabs[0]?.id || "";
    }
    return defaultTabId || tabs[0]?.id || "";
  };

  const [activeTab, setActiveTab] = useState<string>(getInitialTab);
  const { isSticky, elementRef } = useStickyTabs();
  const [isMobile, setIsMobile] = useState(false);
  const { isOpen } = useSidebar();

  // Update URL fragment when activeTab changes
  const updateUrlFragment = (tabId: string) => {
    if (typeof window !== "undefined") {
      const newUrl = `${window.location.pathname}${window.location.search}#${tabId}`;
      window.history.replaceState(null, "", newUrl);
    }
  };

  // Handle tab change
  const handleTabChange = (tabId: string) => {
    setActiveTab(tabId);
    updateUrlFragment(tabId);
    onTabChange?.(tabId);
  };

  // Check if we're on mobile
  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 640);
    };

    checkMobile();
    window.addEventListener("resize", checkMobile);

    return () => {
      window.removeEventListener("resize", checkMobile);
    };
  }, []);

  return (
    <div className={`sticky-tabs ${className}`}>
      <div
        ref={elementRef}
        className="relative bg-transparent  flex flex-col  dark:bg-gray-900 border-b pb-0 border-none border-gray-200 dark:border-gray-800"
      >
        {/* Sticky header with tabs */}
        <motion.div
          className={`w-full z-30 bg-white dark:bg-gray-900 transition-shadow duration-200 ${
            isSticky
              ? `fixed top-0 left-0  right-0 shadow-md border-b border-gray-200 dark:border-gray-800
              
              ${isOpen ? "md:left-[350px]" : "md:left-[80px]"}
              `
              : " rounded-xl -mb-1"
          }`}
          initial={false}
          animate={{
            y: isSticky ? 0 : -5,
            opacity: 1,
          }}
          transition={{ duration: 0.2 }}
        >
          <div
            className={`max-w-full mx-auto mb-0 ${
              isSticky ? "py-2 pb-0 px-4" : "py-0 pb-0 mb-0"
            }`}
          >
            <div className="flex overflow-x-auto scrollbar-hide space-x-1 px-4 sm:space-x-2">
              {tabs.map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => handleTabChange(tab.id)}
                  className={`
                    relative px-3 py-3 text-sm sm:text-base font-medium whitespace-nowrap cursor-pointer
                    transition-all duration-200 
                    focus:ring-black rounded-md flex-shrink-0 flex items-center gap-2
                    ${tabClassName}
                    ${
                      activeTab === tab.id
                        ? `text-black dark:text-black-foreground ${activeTabClassName}`
                        : `text-gray-600 hover:text-gray-900 dark:text-gray-400 dark:hover:text-gray-200 ${inactiveTabClassName}`
                    }
                  `}
                  aria-selected={activeTab === tab.id}
                  role="tab"
                >
                  {tab.icon && (
                    <span className="block sm:hidden">{tab.icon}</span>
                  )}
                  {tab.icon && (
                    <span className="hidden sm:block">{tab.icon}</span>
                  )}
                  <span
                    className={
                      isMobile
                        ? "sr-only sm:not-sr-only"
                        : " text-sm font-Medium"
                    }
                  >
                    {tab.label}
                  </span>
                  {activeTab === tab.id && (
                    <motion.div
                      className="absolute bottom-0 left-0 right-0 h-0.5 bg-black dark:bg-black-foreground rounded-full"
                      layoutId={layoutId}
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.2 }}
                    />
                  )}
                </button>
              ))}
            </div>
          </div>
        </motion.div>

        {/* Spacer div to prevent content jump when tabs become sticky */}
        {isSticky && (
          <div className="h-[45px] sm:h-[49px]" aria-hidden="true" />
        )}
      </div>

      {/* Tab content with animation */}
      <div className="p-4  px-0">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
          >
            {tabs.find((tab) => tab.id === activeTab)?.content}
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
