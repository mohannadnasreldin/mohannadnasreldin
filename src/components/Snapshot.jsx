import React from "react";
import { ArrowUpRightIcon } from "@heroicons/react/24/outline";
import SpotlightCard from "./ui/SpotlightCard";
import CountUp from "./ui/CountUp";
import StatusBadge from "./ui/StatusBadge";
import { useLocale } from "../context/LocaleContext";
import { useFluidScroll } from "../context/FluidScrollContext";
import { SNAPSHOT } from "../data/profile";

const stats = [
  {
    id: "years",
    value: SNAPSHOT.years,
    suffix: "+",
    labelKey: "snapshot.years.label",
    subKey: "snapshot.years.sub",
  },
  {
    id: "companies",
    value: SNAPSHOT.companies,
    labelKey: "snapshot.companies.label",
    subKey: "snapshot.companies.sub",
  },
  {
    id: "projects",
    value: SNAPSHOT.projects,
    labelKey: "snapshot.projects.label",
    subKey: "snapshot.projects.sub",
  },
];

/**
 * Recruiter snapshot: the facts a hiring manager needs in one glance —
 * availability, years, companies, shipped work, stack, education, languages.
 */
const Snapshot = () => {
  const { t } = useLocale();
  const { scrollTo } = useFluidScroll();

  return (
    <div className="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
      <SpotlightCard className="glass-panel flex flex-col justify-between gap-6 rounded-3xl p-6 sm:col-span-2 lg:row-span-2">
        <div>
          <StatusBadge label={t("snapshot.status")} />
          <p className="mt-4 max-w-md text-base leading-relaxed text-ink-muted">
            {t("snapshot.statusBody")}
          </p>
        </div>

        <dl className="grid gap-4 border-t border-ink/10 pt-5 sm:grid-cols-2">
          <div>
            <dt className="label-mono text-ink-faint">{t("snapshot.edu.label")}</dt>
            <dd className="mt-1.5 text-sm font-semibold text-ink">
              {t("snapshot.edu.value")}
            </dd>
            <dd className="mt-0.5 text-xs text-ink-muted">{t("snapshot.edu.sub")}</dd>
          </div>
          <div>
            <dt className="label-mono text-ink-faint">{t("snapshot.lang.label")}</dt>
            <dd className="mt-1.5 text-sm font-semibold text-ink">
              {t("snapshot.lang.value")}
            </dd>
            <dd className="mt-0.5 text-xs text-ink-muted">{t("snapshot.lang.sub")}</dd>
          </div>
        </dl>

        <button
          type="button"
          onClick={() => scrollTo("contact")}
          className="group inline-flex w-fit items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.18em] text-accent"
        >
          {t("snapshot.cta")}
          <ArrowUpRightIcon
            className="h-4 w-4 transition-transform duration-300 ease-expo group-hover:-translate-y-0.5 group-hover:translate-x-0.5 rtl:-scale-x-100"
            aria-hidden="true"
          />
        </button>
      </SpotlightCard>

      {stats.map((stat) => (
        <SpotlightCard
          key={stat.id}
          className="glass-panel flex flex-col justify-between rounded-3xl p-5"
        >
          <p className="label-mono text-ink-faint">{t(stat.labelKey)}</p>
          <div className="mt-6">
            <p className="font-display text-4xl font-extrabold tracking-[-0.04em] text-ink">
              <CountUp to={stat.value} suffix={stat.suffix} />
            </p>
            <p className="mt-1 text-xs text-ink-muted">{t(stat.subKey)}</p>
          </div>
        </SpotlightCard>
      ))}

      <SpotlightCard className="glass-panel flex flex-col justify-between rounded-3xl p-5">
        <p className="label-mono text-ink-faint">{t("snapshot.stack.label")}</p>
        <div className="mt-6">
          <p className="font-display text-base font-semibold leading-snug text-ink sm:text-lg">
            {t("snapshot.stack.value")}
          </p>
          <p className="mt-1 text-xs text-ink-muted">{t("snapshot.stack.sub")}</p>
        </div>
      </SpotlightCard>
    </div>
  );
};

export default Snapshot;
