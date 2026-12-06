import React from "react";
import PropTypes from "prop-types";
import EditorialReveal from "./EditorialReveal";
import { useFluidScroll } from "../context/FluidScrollContext";
import { useLocale } from "../context/LocaleContext";

/** Kept for tests. Live page shows these lines in Proof and FAQ. */
const About = ({ id = "about-copy" }) => {
  const { scrollTo } = useFluidScroll();
  const { t } = useLocale();
  const lines = [t("proof.line1"), t("proof.line2"), t("proof.line3")];

  return (
    <section
      id={id}
      className="relative z-10 px-4 py-20 sm:px-6 lg:px-8"
      aria-labelledby="about-heading"
    >
      <div className="mx-auto max-w-6xl">
        <EditorialReveal>
          <h2
            id="about-heading"
            className="font-display text-3xl font-extrabold tracking-[-0.04em] text-ink"
          >
            {t("about.title")}
          </h2>
          <div className="mt-8 max-w-2xl space-y-4">
            {lines.map((line) => (
              <p
                key={line.slice(0, 28)}
                className="text-base leading-relaxed text-ink-muted sm:text-lg"
              >
                {line}
              </p>
            ))}
          </div>
          <button
            type="button"
            className="mt-8 text-[11px] font-semibold uppercase tracking-[0.18em] text-accent"
            onClick={() => scrollTo("contact")}
          >
            {t("about.cta")}
          </button>
        </EditorialReveal>
      </div>
    </section>
  );
};

About.propTypes = {
  id: PropTypes.string,
};

export default About;
