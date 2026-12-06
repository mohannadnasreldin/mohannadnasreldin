import React from "react";
import PropTypes from "prop-types";
import { useFluidScroll } from "../../context/FluidScrollContext";

/**
 * Infinite marquee (Uiverse-style) for logo and keyword strips.
 * Falls back to a static wrapped list when motion is skipped, so the
 * content stays fully readable on phones and under reduced motion.
 */
const Marquee = ({ items, label, className = "" }) => {
  const { skipMotion } = useFluidScroll();

  if (skipMotion || items.length === 0) {
    return (
      <ul className={`flex flex-wrap gap-x-8 gap-y-3 ${className}`} aria-label={label}>
        {items.map((item) => (
          <li key={item} className="label-mono text-ink-faint">
            {item}
          </li>
        ))}
      </ul>
    );
  }

  return (
    <div
      className={`marquee-mask relative overflow-hidden ${className}`}
      role="group"
      aria-label={label}
    >
      <div
        dir="ltr"
        className="flex w-max items-center animate-marquee hover:[animation-play-state:paused]"
      >
        {[0, 1].map((copy) => (
          <ul
            key={copy}
            className="flex shrink-0 items-center gap-10 pe-10"
            aria-hidden={copy === 1 ? "true" : undefined}
          >
            {items.map((item) => (
              <li
                key={`${copy}-${item}`}
                className="label-mono flex shrink-0 items-center gap-10 whitespace-nowrap text-ink-faint"
              >
                {item}
                <span className="h-1 w-1 rounded-full bg-accent/50" aria-hidden="true" />
              </li>
            ))}
          </ul>
        ))}
      </div>
    </div>
  );
};

Marquee.propTypes = {
  items: PropTypes.arrayOf(PropTypes.string).isRequired,
  label: PropTypes.string,
  className: PropTypes.string,
};

export default Marquee;
