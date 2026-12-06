import React from "react";
import EditorialReveal from "./EditorialReveal";
import Marquee from "./ui/Marquee";
import Snapshot from "./Snapshot";
import { useLocale } from "../context/LocaleContext";
import { PROOF } from "../data/profile";

const Proof = () => {
  const { t } = useLocale();
  const lines = [t("proof.line1"), t("proof.line2"), t("proof.line3")];

  return (
    <section className="section-band-b relative z-10" aria-labelledby="proof-heading">
      <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6 sm:py-28 lg:px-8">
        <EditorialReveal>
          <p className="label-mono text-ink-muted">{t("proof.kicker")}</p>
          <h2
            id="proof-heading"
            className="mt-4 max-w-4xl font-display text-2xl font-extrabold leading-[1.15] tracking-[-0.03em] text-ink sm:text-4xl"
          >
            {lines[0]}
          </h2>
          <div className="mt-8 max-w-2xl space-y-4 text-base leading-relaxed text-ink-muted sm:text-lg">
            {lines.slice(1).map((line) => (
              <p key={line.slice(0, 32)}>{line}</p>
            ))}
          </div>
        </EditorialReveal>

        <div className="mt-12 border-y border-ink/10 py-5">
          <p className="label-mono text-ink-faint">{t("proof.marquee")}</p>
          <Marquee
            items={PROOF}
            label={t("proof.companies")}
            className="mt-3"
          />
        </div>

        <EditorialReveal>
          <Snapshot />
        </EditorialReveal>
      </div>
    </section>
  );
};

export default Proof;
