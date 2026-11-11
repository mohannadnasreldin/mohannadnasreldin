import React, { useMemo } from "react";
import PropTypes from "prop-types";
import { ArrowTopRightOnSquareIcon } from "@heroicons/react/24/outline";
import { FaGithub } from "react-icons/fa";
import EditorialReveal from "./EditorialReveal";
import { useLocale } from "../context/LocaleContext";
import ecommerce from "../assets/E-commerce.png";
import city from "../assets/City Organization.png";
import kanHolland from "../assets/Kan-Holland.png";

const projectMeta = [
  {
    id: "kan",
    title: "Kan Holland K9",
    catKey: "cat.product",
    summaryKey: "project.kan.summary",
    imageUrl: kanHolland,
    demoLink: "https://www.kanholland.com/",
    githubLink: null,
  },
  {
    id: "city",
    title: "City Organization",
    catKey: "cat.product",
    summaryKey: "project.city.summary",
    imageUrl: city,
    demoLink: "https://city-development-association.vercel.app/",
    githubLink: "https://github.com/mohannadnasreldin/city-organization",
  },
  {
    id: "sentiment",
    title: "Commerce with sentiment",
    catKey: "cat.fullstack",
    summaryKey: "project.sentiment.summary",
    imageUrl: null,
    demoLink: null,
    githubLink: "https://github.com/mohannadnasreldin/E-commerce_Sentiment_Analysis",
  },
  {
    id: "ocr",
    title: "Handwritten OCR",
    catKey: "cat.ml",
    summaryKey: "project.ocr.summary",
    imageUrl: null,
    demoLink: null,
    githubLink: "https://github.com/mohannadnasreldin/OCR",
  },
  {
    id: "core",
    title: "E-Commerce core",
    catKey: "cat.fullstack",
    summaryKey: "project.core.summary",
    imageUrl: null,
    demoLink: null,
    githubLink: "https://github.com/mohannadnasreldin/E-Commerce-Core",
  },
  {
    id: "ui",
    title: "E-Commerce UI",
    catKey: "cat.product",
    summaryKey: "project.ui.summary",
    imageUrl: ecommerce,
    demoLink: null,
    githubLink: "https://github.com/mohannadnasreldin/E-Commerce-UI",
  },
];

const archiveMeta = [
  {
    titleKey: "archive.ir",
    noteKey: "archive.ir.note",
    href: "https://github.com/mohannadnasreldin/Information_Retrieval",
  },
  {
    titleKey: "archive.dining",
    noteKey: "archive.dining.note",
    href: "https://github.com/mohannadnasreldin/DiningPhilisopher_Solution",
  },
  {
    titleKey: "archive.graphics",
    noteKey: "archive.graphics.note",
    href: "https://github.com/mohannadnasreldin/Graphics_Package",
  },
  {
    titleKey: "archive.bmi",
    noteKey: "archive.bmi.note",
    href: "https://github.com/mohannadnasreldin/bmi-calculator-app",
  },
  {
    titleKey: "archive.todo",
    noteKey: "archive.todo.note",
    href: "https://github.com/mohannadnasreldin/to-do-list",
  },
];

const Projects = ({ id = "projects" }) => {
  const { t } = useLocale();
  const featured = useMemo(() => projectMeta.slice(0, 3), []);
  const remaining = useMemo(() => projectMeta.slice(3), []);

  return (
    <section
      id={id}
      className="section-band-a relative z-10 px-4 py-20 sm:px-6 sm:py-28 lg:px-8"
      aria-labelledby="projects-heading"
    >
      <div className="mx-auto max-w-6xl">
        <EditorialReveal>
          <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-ink-faint">
            {t("work.kicker")}
          </p>
          <h2
            id="projects-heading"
            className="mt-4 font-display text-3xl font-extrabold tracking-[-0.04em] text-ink sm:text-5xl"
          >
            {t("work.title")}
          </h2>
        </EditorialReveal>

        <ul className="mt-12 divide-y divide-ink/10 border-y border-ink/10">
          {featured.map((project, index) => (
            <li key={project.id}>
              <EditorialReveal delay={index * 70}>
                <article className="grid gap-4 py-8 md:grid-cols-[4rem_1fr_auto] md:items-start">
                  <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-ink-faint">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <div>
                    <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-accent">
                      {t(project.catKey)}
                    </p>
                    <h3 className="mt-2 font-display text-2xl font-semibold text-ink">
                      {project.title}
                    </h3>
                    <p className="mt-3 max-w-2xl text-sm leading-relaxed text-ink-muted sm:text-base">
                      {t(project.summaryKey)}
                    </p>
                  </div>
                  <div className="flex items-center gap-3 md:justify-end">
                    {project.demoLink ? (
                      <a
                        href={project.demoLink}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-[11px] font-semibold uppercase tracking-[0.16em] text-ink transition-colors hover:text-accent"
                      >
                        {t("work.live")}
                        <ArrowTopRightOnSquareIcon className="h-3.5 w-3.5" aria-hidden="true" />
                      </a>
                    ) : null}
                    {project.githubLink ? (
                      <a
                        href={project.githubLink}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={t("work.viewGithub", { title: project.title })}
                        className="text-ink-muted transition-colors hover:text-accent"
                      >
                        <FaGithub className="h-5 w-5" aria-hidden="true" />
                      </a>
                    ) : null}
                  </div>
                </article>
              </EditorialReveal>
            </li>
          ))}
        </ul>

        <EditorialReveal className="mt-12">
          <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-ink-faint">
            {t("work.more")}
          </p>
          <ul className="mt-4 space-y-3">
            {remaining.map((project) => (
              <li
                key={project.id}
                className="flex flex-col gap-1 border-b border-ink/10 py-3 sm:flex-row sm:items-baseline sm:justify-between"
              >
                <div>
                  <span className="font-medium text-ink">{project.title}</span>
                  <span className="ms-2 text-[11px] uppercase tracking-[0.14em] text-ink-faint">
                    {t(project.catKey)}
                  </span>
                  <p className="mt-1 text-sm text-ink-muted">{t(project.summaryKey)}</p>
                </div>
                <div className="flex shrink-0 items-center gap-3">
                  {project.demoLink ? (
                    <a
                      href={project.demoLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[11px] font-semibold uppercase tracking-[0.16em] text-accent"
                    >
                      {t("work.live")}
                    </a>
                  ) : null}
                  {project.githubLink ? (
                    <a
                      href={project.githubLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={t("work.viewGithub", { title: project.title })}
                      className="text-ink-muted hover:text-accent"
                    >
                      <FaGithub className="h-4 w-4" aria-hidden="true" />
                    </a>
                  ) : null}
                </div>
              </li>
            ))}
          </ul>

          <p className="mt-10 text-[11px] font-semibold uppercase tracking-[0.18em] text-ink-faint">
            {t("work.archive")}
          </p>
          <ul className="mt-4 divide-y divide-ink/10">
            {archiveMeta.map((item) => (
              <li
                key={item.titleKey}
                className="flex flex-col gap-1 py-3 sm:flex-row sm:items-baseline sm:justify-between"
              >
                <a
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-medium text-ink hover:text-accent"
                >
                  {t(item.titleKey)}
                </a>
                <span className="text-sm text-ink-muted">{t(item.noteKey)}</span>
              </li>
            ))}
          </ul>
        </EditorialReveal>
      </div>
    </section>
  );
};

Projects.propTypes = {
  id: PropTypes.string,
};

export default Projects;
