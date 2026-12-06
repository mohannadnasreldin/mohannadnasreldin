import React from "react";
import PropTypes from "prop-types";
import EditorialReveal from "./EditorialReveal";
import Skills from "./Skills";
import { useLocale } from "../context/LocaleContext";

const experiences = [
  {
    org: "EGYPTAIR",
    roleKey: "exp.egyptair.role",
    durationKey: "exp.egyptair.duration",
    points: ["exp.egyptair.p1", "exp.egyptair.p2"],
  },
  {
    org: "IFIN Services",
    roleKey: "exp.ifin.role",
    durationKey: "exp.ifin.duration",
    points: ["exp.ifin.p1", "exp.ifin.p2"],
  },
  {
    org: "Aydn Labs",
    roleKey: "exp.aydn.role",
    durationKey: "exp.aydn.duration",
    points: ["exp.aydn.p1"],
  },
  {
    org: "Illusionare",
    roleKey: "exp.illusionare.role",
    durationKey: "exp.illusionare.duration",
    points: ["exp.illusionare.p1"],
  },
  {
    org: "Flextock",
    roleKey: "exp.flextock.role",
    durationKey: "exp.flextock.duration",
    points: ["exp.flextock.p1"],
  },
  {
    org: "Helwan University",
    roleKey: "exp.helwan.role",
    durationKey: "exp.helwan.duration",
    points: ["exp.helwan.p1"],
  },
];

const Experience = ({ id = "experience" }) => {
  const { t } = useLocale();

  return (
    <section
      id={id}
      className="section-band-a relative z-10 px-4 py-20 sm:px-6 sm:py-28 lg:px-8"
      aria-labelledby="experience-heading"
    >
      <div className="mx-auto max-w-6xl">
        <EditorialReveal>
          <p className="label-mono text-ink-faint">{t("exp.kicker")}</p>
          <h2
            id="experience-heading"
            className="mt-4 font-display text-3xl font-extrabold tracking-[-0.04em] text-ink sm:text-5xl"
          >
            {t("exp.title")}
          </h2>
        </EditorialReveal>

        <ol className="mt-12" aria-label={t("exp.timeline")}>
          {experiences.map((exp, index) => (
            <li
              key={`${exp.org}-${exp.roleKey}`}
              className="group relative border-b border-ink/10 pb-9 ps-7 pt-9 last:border-b-0 sm:ps-9"
            >
              <span
                className="absolute inset-y-0 start-[3px] w-px bg-ink/10"
                aria-hidden="true"
              />
              <span
                className="absolute top-[2.75rem] start-0 h-2 w-2 rounded-full bg-accent ring-4 ring-[var(--color-band-a)] transition-transform duration-300 ease-expo group-hover:scale-125"
                aria-hidden="true"
              />

              <EditorialReveal delay={Math.min(index, 4) * 60}>
                <article className="grid gap-3 md:grid-cols-[minmax(0,11rem)_1fr] md:gap-10">
                  <p className="label-mono text-ink-faint md:pt-1.5">
                    {t(exp.durationKey)}
                  </p>
                  <div>
                    <h3 className="font-display text-xl font-semibold tracking-[-0.02em] text-ink transition-colors group-hover:text-accent">
                      {t(exp.roleKey)}
                    </h3>
                    <p className="mt-1 text-sm font-medium text-accent">{exp.org}</p>
                    <ul className="mt-4 space-y-2">
                      {exp.points.map((pointKey) => (
                        <li
                          key={pointKey}
                          className="relative ps-4 text-sm leading-relaxed text-ink-muted"
                        >
                          <span
                            className="absolute start-0 top-[0.55rem] h-1 w-1 rounded-full bg-accent/60"
                            aria-hidden="true"
                          />
                          {t(pointKey)}
                        </li>
                      ))}
                    </ul>
                  </div>
                </article>
              </EditorialReveal>
            </li>
          ))}
        </ol>

        <EditorialReveal>
          <Skills compact id="skills" />
        </EditorialReveal>
      </div>
    </section>
  );
};

Experience.propTypes = {
  id: PropTypes.string,
};

export default Experience;
