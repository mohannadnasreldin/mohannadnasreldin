import React, { Suspense, lazy, useEffect, useState } from "react";
import PropTypes from "prop-types";
import { ArrowDownTrayIcon, EnvelopeIcon } from "@heroicons/react/24/outline";
import { useFluidScroll } from "../context/FluidScrollContext";
import { useLocale } from "../context/LocaleContext";
import { useCvDownload } from "../hooks/useCvDownload";
import EditorialReveal from "./EditorialReveal";
import StatusBadge from "./ui/StatusBadge";
import { SOCIALS } from "../data/profile";
import profilePic from "../assets/profilepic.png";

const HeroScene3D = lazy(() => import("./HeroScene3D"));

const canRunHero3d = () => {
  if (typeof window === "undefined") return false;
  const fine = window.matchMedia?.("(pointer: fine)")?.matches ?? false;
  const wide = window.matchMedia?.("(min-width: 1024px)")?.matches ?? false;
  return fine && wide;
};

const Hero = ({ id = "home" }) => {
  const [desktop3d, setDesktop3d] = useState(false);
  const { scrollTo, liteMode, skipMotion } = useFluidScroll();
  const { t } = useLocale();
  const { downloading, download } = useCvDownload();
  const show3d = desktop3d && !liteMode && !skipMotion;

  useEffect(() => {
    const update = () => setDesktop3d(canRunHero3d());
    update();
    const fine = window.matchMedia("(pointer: fine)");
    const wide = window.matchMedia("(min-width: 1024px)");
    fine.addEventListener?.("change", update);
    wide.addEventListener?.("change", update);
    return () => {
      fine.removeEventListener?.("change", update);
      wide.removeEventListener?.("change", update);
    };
  }, []);

  return (
    <section
      id={id}
      aria-labelledby="hero-heading"
      className="section-band-a relative z-10 flex min-h-[100svh] items-center overflow-hidden px-4 pb-24 pt-28 sm:px-6 sm:pb-28 sm:pt-32 lg:px-8"
    >
      {show3d ? (
        <div
          className="pointer-events-none absolute inset-0 z-0 opacity-40 dark:opacity-70"
          aria-hidden="true"
        >
          <Suspense fallback={null}>
            <HeroScene3D />
          </Suspense>
        </div>
      ) : (
        <div
          className="pointer-events-none absolute end-[-10%] top-24 h-72 w-72 rounded-full bg-accent/10 blur-3xl sm:h-96 sm:w-96"
          aria-hidden="true"
        />
      )}

      <div
        className="pointer-events-none absolute inset-x-0 bottom-0 z-[1] h-32 bg-gradient-to-b from-transparent to-[var(--color-band-a)]"
        aria-hidden="true"
      />

      <div className="relative z-10 mx-auto w-full max-w-6xl">
        <EditorialReveal>
          <div className="grid items-center gap-8 lg:grid-cols-[minmax(0,1fr)_19rem] lg:gap-16">
            <div className="order-first flex items-center gap-4 lg:order-last lg:block">
              <div className="relative h-20 w-20 shrink-0 overflow-hidden rounded-2xl border border-accent/40 bg-surface shadow-glow sm:h-24 sm:w-24 lg:aspect-[4/5] lg:h-auto lg:w-full lg:rounded-[2rem]">
                <img
                  src={profilePic}
                  alt={t("hero.alt")}
                  className="h-full w-full object-cover object-[center_15%]"
                  width={352}
                  height={440}
                  decoding="async"
                />
              </div>

              <div className="min-w-0 lg:hidden">
                <StatusBadge label={t("hero.status")} />
                <p className="label-mono mt-2.5 text-ink-muted">{t("hero.eyebrow")}</p>
              </div>
            </div>

            <div className="order-last lg:order-first">
              <div className="hidden lg:block">
                <StatusBadge label={t("hero.status")} />
                <p className="label-mono mt-4 text-ink-muted">{t("hero.eyebrow")}</p>
              </div>

              <h1
                id="hero-heading"
                className="mt-6 font-display font-extrabold tracking-[-0.06em] text-ink lg:mt-6"
                style={{
                  fontSize: "clamp(3.25rem, 8vw, 5.75rem)",
                  lineHeight: 0.95,
                  fontWeight: 800,
                }}
              >
                {t("hero.first")}
                <br />
                <span className="text-gradient">{t("hero.last")}</span>
              </h1>

              <p className="mt-5 max-w-md text-xl font-medium text-accent-soft sm:text-2xl">
                {t("hero.role")}
              </p>
              <p className="mt-4 max-w-md text-base leading-relaxed text-ink-muted sm:text-lg">
                {t("hero.body")}
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  className="glass-btn-primary"
                  onClick={() => scrollTo("contact")}
                >
                  <EnvelopeIcon className="h-5 w-5" aria-hidden="true" />
                  {t("header.contact")}
                </button>
                <button
                  type="button"
                  className="glass-btn-ghost"
                  onClick={download}
                  aria-busy={downloading}
                >
                  <ArrowDownTrayIcon className="h-5 w-5" aria-hidden="true" />
                  {downloading ? t("hero.downloading") : t("hero.downloadCv")}
                </button>
              </div>

              <ul
                className="mt-8 flex flex-wrap items-center gap-3"
                aria-label={t("hero.primaryLinks")}
              >
                {SOCIALS.map(({ href, label, Icon }) => (
                  <li key={label}>
                    <a
                      href={href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={t("hero.openProfile", { label })}
                      title={label}
                      className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-glass-border bg-glass-bg text-ink-muted transition-colors hover:border-accent/50 hover:text-accent hover:shadow-glow"
                    >
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </EditorialReveal>
      </div>

      <div
        className="pointer-events-none absolute inset-x-0 bottom-5 z-10 hidden justify-center lg:flex"
        aria-hidden="true"
      >
        <span className="label-mono flex flex-col items-center gap-2 text-ink-faint">
          {t("hero.scroll")}
          <span className="h-10 w-px animate-pulse bg-gradient-to-b from-accent to-transparent" />
        </span>
      </div>
    </section>
  );
};

Hero.propTypes = {
  id: PropTypes.string,
};

export default Hero;
