import React, { useEffect, useState } from "react";
import PropTypes from "prop-types";
import { useScrollReveal } from "../hooks/useScrollReveal";
import { useFluidScroll } from "../context/FluidScrollContext";

const EditorialReveal = ({ children, className = "", delay = 0 }) => {
  const { ref, isInView } = useScrollReveal({ threshold: 0.15, triggerOnce: true });
  const { skipMotion } = useFluidScroll();
  const show = skipMotion || isInView;
  const [settled, setSettled] = useState(skipMotion);

  useEffect(() => {
    if (!show || skipMotion) {
      setSettled(Boolean(skipMotion));
      return undefined;
    }
    const timer = window.setTimeout(() => setSettled(true), 700 + delay);
    return () => window.clearTimeout(timer);
  }, [show, skipMotion, delay]);

  return (
    <div
      ref={ref}
      className={`reveal ${show ? "is-in" : ""} ${settled ? "reveal-settled" : ""} ${className}`}
      style={delay ? { transitionDelay: `${delay}ms` } : undefined}
    >
      {children}
    </div>
  );
};

EditorialReveal.propTypes = {
  children: PropTypes.node.isRequired,
  className: PropTypes.string,
  delay: PropTypes.number,
};

export default EditorialReveal;
