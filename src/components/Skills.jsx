import React from "react";
import PropTypes from "prop-types";
import {
  SiJavascript,
  SiReact,
  SiAngular,
  SiTypescript,
  SiNodedotjs,
  SiPython,
  SiPhp,
  SiDjango,
  SiGithub,
  SiNextdotjs,
  SiLaravel,
  SiPostgresql,
  SiDocker,
  SiGit,
} from "react-icons/si";
import { TbBrandCSharp } from "react-icons/tb";
import EditorialReveal from "./EditorialReveal";
import { useLocale } from "../context/LocaleContext";

export const skillGroups = [
  {
    labelKey: "skills.interfaces",
    items: [
      { name: "React", Icon: SiReact },
      { name: "Next.js", Icon: SiNextdotjs },
      { name: "TypeScript", Icon: SiTypescript },
      { name: "Angular", Icon: SiAngular },
    ],
  },
  {
    labelKey: "skills.backends",
    items: [
      { name: "Node.js", Icon: SiNodedotjs },
      { name: "Django", Icon: SiDjango },
      { name: "PHP", Icon: SiPhp },
      { name: "Laravel", Icon: SiLaravel },
    ],
  },
  {
    labelKey: "skills.foundations",
    items: [
      { name: "Python", Icon: SiPython },
      { name: "JavaScript", Icon: SiJavascript },
      { name: "C#", Icon: TbBrandCSharp },
      { name: "PostgreSQL", Icon: SiPostgresql },
    ],
  },
  {
    labelKey: "skills.delivery",
    items: [
      { name: "Git", Icon: SiGit },
      { name: "Docker", Icon: SiDocker },
      { name: "GitHub", Icon: SiGithub },
    ],
  },
];

const SkillChip = ({ name, Icon }) => (
  <span className="inline-flex items-center gap-2 rounded-full border border-ink/10 bg-surface/30 px-3 py-1.5 text-sm text-ink transition-colors hover:border-accent/40 hover:bg-accent/5 hover:text-accent">
    <Icon className="h-3.5 w-3.5 text-ink-faint transition-colors" aria-hidden="true" />
    {name}
  </span>
);

SkillChip.propTypes = {
  name: PropTypes.string.isRequired,
  Icon: PropTypes.elementType.isRequired,
};

const Skills = ({ id = "skills", compact = false }) => {
  const { t } = useLocale();

  if (compact) {
    return (
      <div id={id} className="mt-16">
        <p className="label-mono text-ink-faint">{t("skills.title")}</p>
        <div className="mt-6 grid gap-6 sm:grid-cols-2">
          {skillGroups.map((group) => (
            <div key={group.labelKey}>
              <h3 className="label-mono text-accent">{t(group.labelKey)}</h3>
              <ul className="mt-3 flex flex-wrap gap-2">
                {group.items.map((skill) => (
                  <li key={skill.name}>
                    <SkillChip name={skill.name} Icon={skill.Icon} />
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    );
  }

  return (
    <section
      id={id}
      className="relative z-10 px-4 py-20 sm:px-6 lg:px-8"
      aria-labelledby="skills-heading"
    >
      <div className="mx-auto max-w-6xl">
        <EditorialReveal>
          <h2
            id="skills-heading"
            className="font-display text-3xl font-extrabold tracking-[-0.04em] text-ink"
          >
            {t("skills.title")}
          </h2>
          <div className="mt-10 space-y-8">
            {skillGroups.map((group) => (
              <div key={group.labelKey}>
                <h3 className="label-mono text-accent">{t(group.labelKey)}</h3>
                <ul className="mt-3 flex flex-wrap gap-2">
                  {group.items.map((skill) => (
                    <li key={skill.name}>
                      <SkillChip name={skill.name} Icon={skill.Icon} />
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </EditorialReveal>
      </div>
    </section>
  );
};

Skills.propTypes = {
  id: PropTypes.string,
  compact: PropTypes.bool,
};

export default Skills;
