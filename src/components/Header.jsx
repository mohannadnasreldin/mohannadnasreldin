import React, { useEffect, useRef, useState } from "react";
import PropTypes from "prop-types";
import { AnimatePresence, motion } from "framer-motion";
import {
  Bars3Icon,
  MagnifyingGlassIcon,
  MoonIcon,
  SunIcon,
  XMarkIcon,
} from "@heroicons/react/24/outline";
import { useTheme } from "../context/ThemeContext";
import { useLocale } from "../context/LocaleContext";
import { useFluidScroll } from "../context/FluidScrollContext";
import logo from "../assets/LetterM.webp";

const NAV = [
  { id: "projects", key: "nav.work" },
  { id: "services", key: "nav.services" },
  { id: "experience", key: "nav.experience" },
  { id: "about", key: "nav.about" },
];

const Header = ({ onNavigate, onOpenCommand }) => {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState(null);
  const { isDarkMode, toggleDarkMode } = useTheme();
  const { locale, setLocale, t } = useLocale();
  const { scrollTo, skipMotion } = useFluidScroll();
  const navRef = useRef(null);

  const go = (event, sectionId) => {
    event.preventDefault();
    setOpen(false);
    if (onNavigate) onNavigate(sectionId);
    else scrollTo(sectionId);
  };

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 24);
      if (y < 240) setActive(null);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (typeof IntersectionObserver === "undefined") return undefined;

    const targets = NAV.map((item) => document.getElementById(item.id)).filter(
      Boolean
    );
    if (!targets.length) return undefined;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.target.id);
        });
      },
      { rootMargin: "-45% 0px -50% 0px", threshold: 0 }
    );

    targets.forEach((target) => observer.observe(target));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!open) return undefined;
    const onOutside = (event) => {
      if (navRef.current && !navRef.current.contains(event.target)) setOpen(false);
    };
    document.addEventListener("mousedown", onOutside);
    document.body.classList.add("overflow-hidden");
    return () => {
      document.removeEventListener("mousedown", onOutside);
      document.body.classList.remove("overflow-hidden");
    };
  }, [open]);

  const linkClass =
    "relative rounded-sm px-2 py-1 text-[11px] font-semibold uppercase tracking-[0.18em] transition-colors";

  const toggleLocale = () => setLocale(locale === "ar" ? "en" : "ar");
  const indicatorTransition = skipMotion
    ? { duration: 0 }
    : { type: "spring", stiffness: 420, damping: 34, mass: 0.6 };
  const isApple =
    typeof navigator !== "undefined" &&
    /Mac|iPhone|iPad/.test(navigator.platform || navigator.userAgent);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 border-b px-4 backdrop-blur-md transition-[background-color,border-color,box-shadow] duration-300 ease-expo sm:px-6 lg:px-8 ${
        scrolled
          ? "border-ink/10 bg-[color-mix(in_srgb,var(--color-band-a)_92%,transparent)] shadow-[0_8px_28px_rgba(0,0,0,0.12)]"
          : "border-ink/10 bg-[color-mix(in_srgb,var(--color-band-a)_72%,transparent)] shadow-[0_1px_0_color-mix(in_srgb,var(--color-ink)_4%,transparent)]"
      }`}
    >
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 py-4">
        <button
          type="button"
          onClick={(event) => go(event, "home")}
          className="flex shrink-0 items-center gap-2.5 text-start text-[11px] font-semibold uppercase tracking-[0.16em] text-ink"
          aria-label={t("header.home")}
        >
          <img
            src={logo}
            alt=""
            className={`h-7 w-auto shrink-0 ${isDarkMode ? "invert" : ""}`}
            width={28}
            height={28}
            decoding="async"
          />
          <span className="hidden sm:inline">{t("header.brand")}</span>
        </button>

        <nav className="hidden items-center gap-5 md:flex" aria-label={t("nav.main")}>
          {NAV.map((item) => {
            const isActive = active === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={(event) => go(event, item.id)}
                aria-current={isActive ? "true" : undefined}
                className={`${linkClass} ${
                  isActive ? "text-ink" : "text-ink-muted hover:text-accent"
                }`}
              >
                {t(item.key)}
                {isActive ? (
                  <motion.span
                    layoutId="nav-active-indicator"
                    className="absolute inset-x-2 -bottom-1 h-px bg-accent"
                    aria-hidden="true"
                    transition={indicatorTransition}
                  />
                ) : null}
              </a>
            );
          })}
        </nav>

        <div className="flex items-center gap-2 sm:gap-3">
          <button
            type="button"
            onClick={onOpenCommand}
            className="hidden items-center gap-2 whitespace-nowrap rounded-full border border-ink/10 bg-ink/[0.03] px-2.5 py-1.5 text-ink-muted transition-colors hover:border-accent/40 hover:text-accent md:inline-flex"
            aria-label={t("cmd.open")}
          >
            <MagnifyingGlassIcon className="h-4 w-4" aria-hidden="true" />
            <span className="label-mono hidden lg:inline">{t("cmd.hint")}</span>
            <kbd className="kbd hidden sm:inline-flex">
              {isApple ? "⌘K" : "Ctrl K"}
            </kbd>
          </button>

          <button
            type="button"
            onClick={toggleLocale}
            className="text-[11px] font-semibold uppercase tracking-[0.18em] text-ink-muted transition-colors hover:text-accent"
            aria-label={t("header.langSwitch")}
          >
            {locale === "ar" ? t("header.langEn") : t("header.langAr")}
          </button>

          <button
            type="button"
            onClick={toggleDarkMode}
            className="inline-flex h-9 w-9 items-center justify-center text-ink transition-colors hover:text-accent"
            aria-label={isDarkMode ? t("header.light") : t("header.dark")}
          >
            {isDarkMode ? (
              <SunIcon className="h-5 w-5" aria-hidden="true" />
            ) : (
              <MoonIcon className="h-5 w-5" aria-hidden="true" />
            )}
          </button>

          <a
            href="#contact"
            onClick={(event) => go(event, "contact")}
            className="hidden whitespace-nowrap rounded-full border border-accent/40 px-3 py-1.5 text-[11px] font-semibold uppercase tracking-[0.18em] text-accent transition-colors hover:bg-accent/10 md:inline"
          >
            {t("header.contact")}
          </a>

          <button
            type="button"
            className="inline-flex h-9 w-9 items-center justify-center text-ink md:hidden"
            onClick={() => setOpen((value) => !value)}
            aria-label={open ? t("header.closeMenu") : t("header.openMenu")}
            aria-expanded={open}
          >
            {open ? (
              <XMarkIcon className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Bars3Icon className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open ? (
          <motion.nav
            ref={navRef}
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: skipMotion ? 0 : 0.22 }}
            className="border-t border-ink/10 bg-surface px-4 py-3 md:hidden"
            aria-label={t("nav.mobile")}
          >
            {NAV.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={(event) => go(event, item.id)}
                className="flex items-center justify-between border-b border-ink/5 py-3 text-[11px] font-semibold uppercase tracking-[0.18em] text-ink last:border-b-0"
              >
                {t(item.key)}
                <span className="label-mono text-ink-faint" aria-hidden="true">
                  →
                </span>
              </a>
            ))}
            <a
              href="#contact"
              onClick={(event) => go(event, "contact")}
              className="mt-2 block rounded-full bg-accent/10 px-3 py-3 text-center text-[11px] font-semibold uppercase tracking-[0.18em] text-accent"
            >
              {t("header.contact")}
            </a>
          </motion.nav>
        ) : null}
      </AnimatePresence>
    </header>
  );
};

Header.propTypes = {
  onNavigate: PropTypes.func,
  onOpenCommand: PropTypes.func,
};

export default Header;
