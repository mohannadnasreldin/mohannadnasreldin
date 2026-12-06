import React, { useEffect, useState } from "react";
import PropTypes from "prop-types";
import { useScrollReveal } from "../../hooks/useScrollReveal";
import { useFluidScroll } from "../../context/FluidScrollContext";

/**
 * Counts up to a number the first time it scrolls into view.
 * Renders the final value immediately when motion is skipped.
 */
const CountUp = ({ to, suffix = "", duration = 1400, className = "" }) => {
  const { skipMotion } = useFluidScroll();
  const { ref, isInView } = useScrollReveal({ threshold: 0.35, triggerOnce: true });
  const [value, setValue] = useState(0);

  useEffect(() => {
    if (skipMotion) {
      setValue(to);
      return undefined;
    }
    if (!isInView) return undefined;

    let raf = 0;
    const started = performance.now();
    const tick = (now) => {
      const progress = Math.min(1, (now - started) / duration);
      setValue(Math.round(to * (1 - Math.pow(1 - progress, 3))));
      if (progress < 1) raf = window.requestAnimationFrame(tick);
    };
    raf = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(raf);
  }, [isInView, skipMotion, to, duration]);

  return (
    <span ref={ref} className={`tabular-nums ${className}`}>
      {value}
      {suffix}
    </span>
  );
};

CountUp.propTypes = {
  to: PropTypes.number.isRequired,
  suffix: PropTypes.string,
  duration: PropTypes.number,
  className: PropTypes.string,
};

export default CountUp;
