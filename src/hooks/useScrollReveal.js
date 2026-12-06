import { useEffect, useState, useRef } from "react";
import { useReducedMotion } from "./useReducedMotion";

/**
 * Hook for scroll-reveal animations using Intersection Observer.
 * @param {Object} options - Intersection Observer options
 * @returns {{ ref: React.RefObject, isInView: boolean }}
 */
export const useScrollReveal = (options = {}) => {
  const threshold = options.threshold ?? 0.15;
  const triggerOnce = options.triggerOnce ?? true;
  const rootMargin = options.rootMargin ?? "0px 0px -8% 0px";
  const [isInView, setIsInView] = useState(false);
  const ref = useRef(null);
  const isReducedMotion = useReducedMotion();

  useEffect(() => {
    if (isReducedMotion || typeof IntersectionObserver === "undefined") {
      setIsInView(true);
      return undefined;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsInView(true);
          if (triggerOnce) observer.unobserve(entry.target);
        } else if (!triggerOnce) {
          setIsInView(false);
        }
      },
      { threshold, rootMargin }
    );

    const currentRef = ref.current;
    if (currentRef) {
      observer.observe(currentRef);
      const rect = currentRef.getBoundingClientRect();
      if (rect.top < window.innerHeight && rect.bottom > 0) {
        setIsInView(true);
        if (triggerOnce) observer.unobserve(currentRef);
      }
    }

    return () => {
      if (currentRef) observer.unobserve(currentRef);
    };
  }, [threshold, triggerOnce, rootMargin, isReducedMotion]);

  return { ref, isInView };
};
