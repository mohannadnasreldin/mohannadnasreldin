import React, { useEffect, useState } from "react";
import PropTypes from "prop-types";
import { ClockIcon } from "@heroicons/react/24/outline";
import { SOCIALS } from "../data/profile";
import { useFluidScroll } from "../context/FluidScrollContext";
import { useLocale } from "../context/LocaleContext";

const Footer = ({ year = new Date().getFullYear() }) => {
  const { scrollTo } = useFluidScroll();
  const { locale, t } = useLocale();
  const [time, setTime] = useState("");

  useEffect(() => {
    const format = new Intl.DateTimeFormat(locale === "ar" ? "ar-EG" : "en-GB", {
      timeZone: "Africa/Cairo",
      hour: "2-digit",
      minute: "2-digit",
      hour12: false,
    });
    const tick = () => setTime(format.format(new Date()));
    tick();
    const timer = window.setInterval(tick, 60000);
    return () => window.clearInterval(timer);
  }, [locale]);

  return (
    <footer className="section-band-b relative z-10 border-t border-ink/10 px-4 pb-24 pt-10 sm:px-6 sm:pb-10 lg:px-8">
      <div className="mx-auto flex max-w-6xl flex-col gap-6 sm:flex-row sm:items-end sm:justify-between lg:pe-36">
        <div className="space-y-2.5">
          <p className="text-sm text-ink-muted">
            &copy; {year} Mohannad Nasreldin · {t("footer.tag")}
          </p>
          <p className="label-mono flex flex-wrap items-center gap-x-5 gap-y-2 text-ink-faint">
            <span className="inline-flex items-center gap-1.5 text-accent">
              <span
                className="h-1.5 w-1.5 animate-pulse rounded-full bg-accent"
                aria-hidden="true"
              />
              {t("footer.available")}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <ClockIcon className="h-3.5 w-3.5" aria-hidden="true" />
              {t("footer.local")} {time}
            </span>
            <span className="inline-flex items-center gap-1.5">
              {t("footer.built")}
            </span>
          </p>
        </div>

        <div className="flex items-center gap-3">
          {SOCIALS.map(({ href, label, Icon }) => (
            <a
              key={label}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={label}
              title={label}
              className="text-ink-faint transition-colors hover:text-accent"
            >
              <Icon className="h-5 w-5" aria-hidden="true" />
            </a>
          ))}
          <button
            type="button"
            className="ms-1 rounded-full border border-ink/10 px-3 py-1.5 text-[11px] font-semibold uppercase tracking-[0.18em] text-ink-muted transition-colors hover:border-accent/40 hover:text-accent"
            onClick={() => scrollTo("contact")}
          >
            {t("footer.contact")}
          </button>
        </div>
      </div>
    </footer>
  );
};

Footer.propTypes = {
  year: PropTypes.number,
};

export default Footer;
