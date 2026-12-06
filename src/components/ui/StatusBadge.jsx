import React from "react";
import PropTypes from "prop-types";

/**
 * Availability pill with a pulsing dot. The pulse is disabled automatically
 * by the global prefers-reduced-motion rule.
 */
const StatusBadge = ({ label, className = "" }) => (
  <span
    className={`inline-flex items-center gap-2 whitespace-nowrap rounded-full border border-accent/30 bg-accent/10 px-3 py-1.5 label-mono text-accent ${className}`}
  >
    <span className="relative flex h-2 w-2 shrink-0" aria-hidden="true">
      <span className="absolute inset-0 animate-ping rounded-full bg-accent/70" />
      <span className="relative h-2 w-2 rounded-full bg-accent" />
    </span>
    {label}
  </span>
);

StatusBadge.propTypes = {
  label: PropTypes.string.isRequired,
  className: PropTypes.string,
};

export default StatusBadge;
