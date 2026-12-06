import React, { useCallback, useEffect, useRef } from "react";
import PropTypes from "prop-types";
import { useFluidScroll } from "../../context/FluidScrollContext";

/**
 * Surface with a cursor-tracked spotlight and a light perspective tilt.
 * Both effects are driven by CSS custom properties written inside one rAF,
 * so no React state changes happen while the pointer moves.
 */
const SpotlightCard = ({
  as: Tag = "div",
  children,
  className = "",
  tilt = true,
  ...rest
}) => {
  const ref = useRef(null);
  const frame = useRef(0);
  const { skipMotion } = useFluidScroll();

  const handlePointerMove = useCallback(
    (event) => {
      const node = ref.current;
      if (!node || skipMotion || frame.current) return;

      const { clientX, clientY } = event;
      frame.current = window.requestAnimationFrame(() => {
        frame.current = 0;
        const rect = node.getBoundingClientRect();
        if (!rect.width || !rect.height) return;

        const x = ((clientX - rect.left) / rect.width) * 100;
        const y = ((clientY - rect.top) / rect.height) * 100;
        node.style.setProperty("--spot-x", `${x.toFixed(2)}%`);
        node.style.setProperty("--spot-y", `${y.toFixed(2)}%`);

        if (tilt) {
          const rotateX = ((y - 50) / 50) * -4;
          const rotateY = ((x - 50) / 50) * 4;
          node.style.setProperty("--tilt-x", `${rotateX.toFixed(2)}deg`);
          node.style.setProperty("--tilt-y", `${rotateY.toFixed(2)}deg`);
        }
      });
    },
    [skipMotion, tilt]
  );

  const reset = useCallback(() => {
    const node = ref.current;
    if (!node) return;
    node.style.setProperty("--tilt-x", "0deg");
    node.style.setProperty("--tilt-y", "0deg");
  }, []);

  useEffect(
    () => () => {
      if (frame.current) window.cancelAnimationFrame(frame.current);
    },
    []
  );

  const classes = [
    "spotlight-card",
    tilt && !skipMotion ? "spotlight-tilt" : "",
    className,
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <Tag
      ref={ref}
      onPointerMove={handlePointerMove}
      onPointerLeave={reset}
      onBlur={reset}
      className={classes}
      {...rest}
    >
      {children}
    </Tag>
  );
};

SpotlightCard.propTypes = {
  as: PropTypes.elementType,
  children: PropTypes.node,
  className: PropTypes.string,
  tilt: PropTypes.bool,
};

export default SpotlightCard;
