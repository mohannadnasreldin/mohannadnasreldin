import React, { useMemo } from "react";
import PropTypes from "prop-types";
import { ArrowTopRightOnSquareIcon } from "@heroicons/react/24/outline";
import { FaGithub } from "react-icons/fa";
import EditorialReveal from "./EditorialReveal";
import SpotlightCard from "./ui/SpotlightCard";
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
    statusKey: "work.status.live",
    imageUrl: kanHolland,
    demoLink: "https://www.kanholland.com/",
    githubLink: null,
  },
  {
    id: "city",
    title: "City Organization",
    catKey: "cat.product",
    summaryKey: "project.city.summary",
    statusKey: "work.status.live",
    imageUrl: city,
    demoLink: "https://city-development-association.vercel.app/",
    githubLink: "https://github.com/mohannadnasreldin/city-organization",
  },
  {
    id: "sentiment",
    title: "Commerce with sentiment",
    catKey: "cat.fullstack",
    summaryKey: "project.sentiment.summary",
    statusKey: "work.status.open",
    imageUrl: null,
    demoLink: null,
    githubLink: "https://github.com/mohannadnasreldin/E-commerce_Sentiment_Analysis",
  },
  {
    id: "ocr",
    title: "Handwritten OCR",
    catKey: "cat.ml",
    summaryKey: "project.ocr.summary",
    statusKey: "work.status.open",
    imageUrl: null,
    demoLink: null,
    githubLink: "https://github.com/mohannadnasreldin/OCR",
  },
  {
    id: "core",
    title: "E-Commerce core",
    catKey: "cat.fullstack",
    summaryKey: "project.core.summary",
    statusKey: "work.status.open",
    imageUrl: null,
    demoLink: null,
    githubLink: "https://github.com/mohannadnasreldin/E-Commerce-Core",
  },
  {
    id: "ui",
    title: "E-Commerce UI",
    catKey: "cat.product",
    summaryKey: "project.ui.summary",
    statusKey: "work.status.open",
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
          <p className="label-mono text-ink-faint">{t("work.kicker")}</p>
          <div className="mt-4 flex flex-wrap items-end justify-between gap-4">
            <h2
              id="projects-heading"
              className="font-display text-3xl font-extrabold tracking-[-0.04em] text-ink sm:text-5xl"
            >
              {t("work.title")}
            </h2>
            <p className="label-mono text-ink-faint">{t("work.count", { count: projectMeta.length })}</p>
          </div>
        </EditorialReveal>

        <ul className="mt-12 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {featured.map((project, index) => {
            const isLive = project.statusKey === "work.status.live";
            return (
              <li key={project.id} className="h-full">
                <EditorialReveal delay={index * 80} className="h-full">
                  <SpotlightCard className="glass-panel group flex h-full flex-col overflow-hidden rounded-3xl">
                    <div className="relative aspect-[16/10] overflow-hidden bg-surface-deep/40">
                      {project.imageUrl ? (
                        <img
                          src={project.imageUrl}
                          alt=""
                          className="h-full w-full object-cover transition-transform duration-700 ease-expo group-hover:scale-[1.04]"
                          loading="lazy"
                          decoding="async"
                        />
                      ) : (
                        <div className="flex h-full w-full items-center justify-center bg-[radial-gradient(circle_at_30%_20%,var(--color-accent-glow),transparent_65%)]">
                          <span className="font-display text-6xl font-extrabold tracking-tighter text-accent/25">
                            {String(index + 1).padStart(2, "0")}
                          </span>
                        </div>
                      )}

                      <span className="label-mono absolute start-3 top-3 rounded-full border border-ink/10 bg-[color-mix(in_srgb,var(--color-surface-raised)_78%,transparent)] px-2.5 py-1 text-ink backdrop-blur-sm">
                        {t(project.catKey)}
                      </span>
                    </div>

                    <div className="flex flex-1 flex-col gap-3 p-5">
                      <div className="flex items-baseline justify-between gap-3">
                        <h3 className="font-display text-xl font-semibold tracking-[-0.02em] text-ink">
                          {project.title}
                        </h3>
                        <span className="label-mono shrink-0 text-ink-faint">
                          {String(index + 1).padStart(2, "0")}
                        </span>
                      </div>

                      <p className="text-sm leading-relaxed text-ink-muted">
                        {t(project.summaryKey)}
                      </p>

                      <div className="mt-auto flex items-center justify-between gap-3 pt-3">
                        <span
                          className={`label-mono inline-flex items-center gap-1.5 ${
                            isLive ? "text-accent" : "text-ink-faint"
                          }`}
                        >
                          <span
                            className={`h-1.5 w-1.5 rounded-full ${
                              isLive ? "bg-accent" : "bg-ink-faint"
                            }`}
                            aria-hidden="true"
                          />
                          {t(project.statusKey)}
                        </span>

                        <div className="flex items-center gap-3">
                          {project.demoLink ? (
                            <a
                              href={project.demoLink}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1 text-[11px] font-semibold uppercase tracking-[0.16em] text-ink transition-colors hover:text-accent"
                            >
                              {t("work.live")}
                              <ArrowTopRightOnSquareIcon
                                className="h-3.5 w-3.5"
                                aria-hidden="true"
                              />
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
                      </div>
                    </div>
                  </SpotlightCard>
                </EditorialReveal>
              </li>
            );
          })}
        </ul>

        <EditorialReveal className="mt-14">
          <p className="label-mono text-ink-faint">{t("work.more")}</p>
          <ul className="mt-4 grid gap-x-10 gap-y-1 sm:grid-cols-2">
            {remaining.map((project) => (
              <li
                key={project.id}
                className="flex flex-col gap-1 border-b border-ink/10 py-4"
              >
                <div className="flex items-baseline justify-between gap-3">
                  <span className="font-medium text-ink">{project.title}</span>
                  <div className="flex shrink-0 items-center gap-3">
                    <span className="label-mono text-ink-faint">
                      {t(project.catKey)}
                    </span>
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
                        className="text-ink-muted transition-colors hover:text-accent"
                      >
                        <FaGithub className="h-4 w-4" aria-hidden="true" />
                      </a>
                    ) : null}
                  </div>
                </div>
                <p className="text-sm leading-relaxed text-ink-muted">
                  {t(project.summaryKey)}
                </p>
              </li>
            ))}
          </ul>

          <p className="label-mono mt-12 text-ink-faint">{t("work.archive")}</p>
          <ul className="mt-3 divide-y divide-ink/10">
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
