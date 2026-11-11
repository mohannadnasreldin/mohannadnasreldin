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
          <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-ink-faint">
            {t("exp.kicker")}
          </p>
          <h2
            id="experience-heading"
            className="mt-4 font-display text-3xl font-extrabold tracking-[-0.04em] text-ink sm:text-5xl"
          >
            {t("exp.title")}
          </h2>
        </EditorialReveal>

        <ul className="mt-12 divide-y divide-ink/10 border-y border-ink/10">
          {experiences.map((exp, index) => (
            <li key={`${exp.org}-${exp.roleKey}`}>
              <EditorialReveal delay={Math.min(index, 4) * 60}>
                <article className="grid gap-3 py-8 md:grid-cols-[minmax(0,12rem)_1fr] md:gap-10">
                  <p className="text-sm text-ink-faint">{t(exp.durationKey)}</p>
                  <div>
                    <h3 className="font-display text-xl font-semibold text-ink">
                      {t(exp.roleKey)}
                    </h3>
                    <p className="mt-1 text-sm font-medium text-accent">{exp.org}</p>
                    <ul className="mt-4 space-y-2">
                      {exp.points.map((pointKey) => (
                        <li
                          key={pointKey}
                          className="text-sm leading-relaxed text-ink-muted"
                        >
                          {t(pointKey)}
                        </li>
                      ))}
                    </ul>
                  </div>
                </article>
              </EditorialReveal>
            </li>
          ))}
        </ul>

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
