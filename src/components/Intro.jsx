import React, { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { useFluidScroll } from "../context/FluidScrollContext";
import { useLocale } from "../context/LocaleContext";

const DURATION_MS = 2400;
const EASE = [0.16, 1, 0.3, 1];

const Intro = () => {
  const { skipMotion } = useFluidScroll();
  const { t } = useLocale();
  const [visible, setVisible] = useState(!skipMotion);
  const pctRef = useRef(null);
  const barRef = useRef(null);
  const liveRef = useRef(null);

  useEffect(() => {
    if (skipMotion) {
      setVisible(false);
      return undefined;
    }

    let frame = 0;
    let doneTimer = 0;
    const started = performance.now();

    const tick = (now) => {
      const next = Math.min(100, ((now - started) / DURATION_MS) * 100);
      const pct = Math.round(next);
      if (pctRef.current) {
        pctRef.current.textContent = String(pct).padStart(2, "0");
      }
      if (barRef.current) {
        barRef.current.style.transform = `scaleX(${next / 100})`;
      }
      if (liveRef.current) {
        liveRef.current.setAttribute("aria-valuenow", String(pct));
      }
      if (next >= 100) {
        doneTimer = window.setTimeout(() => setVisible(false), 320);
        return;
      }
      frame = window.requestAnimationFrame(tick);
    };

    frame = window.requestAnimationFrame(tick);
    return () => {
      window.cancelAnimationFrame(frame);
      window.clearTimeout(doneTimer);
    };
  }, [skipMotion]);

  return (
    <AnimatePresence>
      {visible ? (
        <motion.div
          key="intro"
          ref={liveRef}
          className="fixed inset-0 z-[100] flex flex-col justify-between overflow-hidden bg-surface-deep p-6 sm:p-10"
          role="dialog"
          aria-label={t("intro.aria")}
          aria-busy="true"
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={0}
          initial={{ y: 0 }}
          exit={{ y: "-100%" }}
          transition={{ duration: 0.85, ease: [0.76, 0, 0.24, 1] }}
          style={{ willChange: "transform" }}
        >
          <div
            className="intro-glow pointer-events-none absolute -left-1/4 top-0 h-[55vh] w-[70vw] rounded-full bg-accent/20 blur-3xl"
            aria-hidden="true"
          />

          <motion.p
            className="relative z-10 pt-6 font-display text-[11px] font-semibold uppercase tracking-[0.28em] text-ink-muted sm:pt-8"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: EASE }}
          >
            Mohannad Nasreldin
          </motion.p>

          <div className="relative z-10 mx-auto flex w-full max-w-lg flex-1 flex-col justify-center">
            <motion.p
              className="font-display text-6xl font-bold tracking-[-0.07em] text-ink tabular-nums sm:text-8xl"
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.05, ease: EASE }}
            >
              <span ref={pctRef}>00</span>
              <span className="text-accent">%</span>
            </motion.p>

            <div
              className="mt-8 h-1 w-full overflow-hidden rounded-full bg-ink/10"
              aria-hidden="true"
            >
              <div
                ref={barRef}
                className="h-full origin-left rounded-full bg-accent shadow-[0_0_24px_var(--color-accent-glow)] will-change-transform rtl:origin-right"
                style={{ transform: "scaleX(0)" }}
              />
            </div>

            <p className="intro-pulse mt-5 text-[11px] font-semibold uppercase tracking-[0.28em] text-ink-muted">
              {t("intro.loading")}
            </p>
          </div>

          <div className="relative z-10 flex justify-end pb-2">
            <motion.button
              type="button"
              className="text-[11px] font-semibold uppercase tracking-[0.22em] text-ink-muted transition-colors hover:text-accent"
              onClick={() => setVisible(false)}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.35, duration: 0.4 }}
            >
              {t("intro.skip")}
            </motion.button>
          </div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
};

export default Intro;
