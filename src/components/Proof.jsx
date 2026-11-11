import React from "react";
import EditorialReveal from "./EditorialReveal";
import { useLocale } from "../context/LocaleContext";
import { PROOF } from "./Hero";

const Proof = () => {
  const { t } = useLocale();
  const lines = [t("proof.line1"), t("proof.line2"), t("proof.line3")];

  return (
    <section
      className="section-band-b relative z-10"
      aria-labelledby="proof-heading"
    >
      <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6 sm:py-28 lg:px-8">
        <EditorialReveal>
          <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-ink-muted">
            {t("proof.kicker")}
          </p>
          <h2
            id="proof-heading"
            className="mt-4 max-w-3xl font-display text-3xl font-extrabold leading-[1.05] tracking-[-0.04em] sm:text-5xl"
          >
            {lines[0]}
          </h2>
          <div className="mt-8 max-w-2xl space-y-4 text-base leading-relaxed text-ink-muted sm:text-lg">
            {lines.slice(1).map((line) => (
              <p key={line.slice(0, 32)}>{line}</p>
            ))}
          </div>
          <ul
            className="mt-12 flex flex-wrap gap-x-6 gap-y-3"
            aria-label={t("proof.companies")}
          >
            {PROOF.map((name) => (
              <li
                key={name}
                className="text-[11px] font-semibold uppercase tracking-[0.2em] text-ink-faint"
              >
                {name}
              </li>
            ))}
          </ul>
        </EditorialReveal>
      </div>
    </section>
  );
};

export default Proof;
