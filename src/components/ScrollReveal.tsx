'use client';

import React, { useEffect, useRef } from 'react';

export default function ScrollRevealProvider({ children }: { children: React.ReactNode }) {
  const isInitialized = useRef(false);

  useEffect(() => {
    // Mark as initialized early so content doesn't stay hidden
    // even if IntersectionObserver fails or is unsupported
    const root = document.documentElement;
    root.classList.add('js-ready');
    isInitialized.current = true;

    // Check for reduced motion preference - skip animations entirely
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    // Check IntersectionObserver support
    if (!window.IntersectionObserver) return;

    const observerOptions = {
      root: null,
      rootMargin: '0px 0px -50px 0px',
      threshold: 0.1,
    };

    const observer = new IntersectionObserver((entries, observerInstance) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('reveal-active');
          // Stop observing this element after animation to prevent re-triggering
          observerInstance.unobserve(entry.target);
        }
      });
    }, observerOptions);

    const elements = document.querySelectorAll('.reveal');
    elements.forEach((el) => {
      // Only observe elements that were successfully selected
      observer.observe(el);
    });

    return () => {
      elements.forEach((el) => observer.unobserve(el));
    };
  }, []);

  return <>{children}</>;
}