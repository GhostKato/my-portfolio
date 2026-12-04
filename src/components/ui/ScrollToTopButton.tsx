"use client";

import React, { useState, useEffect } from "react";
import { ArrowUp } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { useLocale } from "@/components/providers/Providers";

const SCROLL_THRESHOLD = 400;
const BASE_OFFSET = 24;

export function ScrollToTopButton() {
  const { locale } = useLocale();
  const [visible, setVisible] = useState(false);
  const [bottomOffset, setBottomOffset] = useState(BASE_OFFSET);

  useEffect(() => {
    const updatePosition = () => {
      setVisible(window.scrollY > SCROLL_THRESHOLD);

      const footer = document.querySelector("footer");
      if (!footer) {
        setBottomOffset(BASE_OFFSET);
        return;
      }

      const footerTop = footer.getBoundingClientRect().top;
      const viewportHeight = window.innerHeight;

      if (footerTop < viewportHeight) {
        const footerVisibleHeight = viewportHeight - footerTop;
        setBottomOffset(footerVisibleHeight + BASE_OFFSET);
      } else {
        setBottomOffset(BASE_OFFSET);
      }
    };

    updatePosition();
    window.addEventListener("scroll", updatePosition, { passive: true });
    window.addEventListener("resize", updatePosition, { passive: true });

    return () => {
      window.removeEventListener("scroll", updatePosition);
      window.removeEventListener("resize", updatePosition);
    };
  }, []);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  return (
    <AnimatePresence>
      {visible && (
        <motion.button
          type="button"
          onClick={scrollToTop}
          aria-label={locale === "en" ? "Scroll to top" : "Прокрутити вгору"}
          initial={{ opacity: 0, scale: 0.85, y: 12 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.85, y: 12 }}
          transition={{ duration: 0.2 }}
          style={{ bottom: `${bottomOffset}px` }}
          className="fixed right-4 sm:right-6 lg:right-8 z-30 inline-flex items-center justify-center w-11 h-11 rounded-xl bg-accent hover:bg-accent-hover text-bg-light dark:text-ink-dark shadow-lg transition-colors"
        >
          <ArrowUp className="w-5 h-5" />
        </motion.button>
      )}
    </AnimatePresence>
  );
}
