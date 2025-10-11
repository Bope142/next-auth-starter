"use client";

import { useState, useEffect, useRef } from "react";

export function useStickyTabs(offset = 0) {
  const [isSticky, setIsSticky] = useState(false);
  const elementRef = useRef<HTMLDivElement>(null);
  const [elementHeight, setElementHeight] = useState(0);

  useEffect(() => {
    const element = elementRef.current;
    if (!element) return;

    // Store the element's height for the spacer
    setElementHeight(element.getBoundingClientRect().height);

    const container = document.getElementById("container_view_page");
    if (!container) return;

    const handleScroll = () => {
      const elementTop = element.getBoundingClientRect().top;
      setIsSticky(elementTop <= offset);
    };

    // Initial check
    handleScroll();

    container.addEventListener("scroll", handleScroll);
    return () => {
      container.removeEventListener("scroll", handleScroll);
    };
  }, [offset]);

  return { isSticky, elementRef, elementHeight };
}
